import { setTimeout as delay } from "node:timers/promises";
import sharp from "sharp";
import type { Book, CoverSource } from "../lib/bookshelf";
import { httpsCoverUrl, normalizeIsbn } from "./bookshelf-files.ts";

type Provider = "Open Library" | "Google Books" | "Manual override";
type Issue = { provider: Provider; kind: "temporary" | "rate limit" | "configuration"; detail: string; retryAt?: number };
type Cover = { coverUrl: string; coverSource: CoverSource };
type SearchResult = { title?: string; subtitle?: string; author_name?: string[]; cover_i?: number };
type GoogleVolume = {
  volumeInfo?: {
    title?: string;
    subtitle?: string;
    authors?: string[];
    imageLinks?: { thumbnail?: string; smallThumbnail?: string };
  };
};
type CoverLookup = { cover: Cover | null; deferred: boolean; invalidOverride: boolean };

const coverLimit = 4 * 1024 * 1024;
const unavailable = new Set([404, 410]);
const userAgent = "PortfolioBookshelf/1.0 (https://github.com/mayhemking007/portfolio-website-GL)";

function normalizeWords(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

function mainTitle(value: string) {
  return normalizeWords(value.split(/:|\s+[-–—]\s+/)[0].replace(/\s*\([^)]*#\d+[^)]*\)\s*$/, ""));
}

function matchesBook(book: Book, title: string | undefined, authors: string[] | undefined) {
  if (!title || !book.author || !authors?.length) return false;
  return mainTitle(title) === mainTitle(book.title) &&
    authors.some((author) => normalizeWords(author) === normalizeWords(book.author ?? ""));
}

function openLibraryCover(type: "isbn" | "id", value: string | number) {
  return `https://covers.openlibrary.org/b/${type}/${value}-M.jpg?default=false`;
}

function googleImageUrl(value?: string) {
  const src = httpsCoverUrl(value?.replace(/^http:/i, "https:"));
  if (!src) return null;
  const url = new URL(src);
  if (!["books.google.com", "books.googleusercontent.com"].includes(url.hostname) ||
      /no[-_]?cover|placeholder/i.test(url.pathname)) return null;

  url.searchParams.delete("key");
  url.searchParams.delete("access_token");
  return url.href;
}

function endpoint(base: string, parameters: Record<string, string>) {
  const url = new URL(base);
  url.search = new URLSearchParams(parameters).toString();
  return url.href;
}

async function readImage(response: Response): Promise<Buffer | null> {
  if (!/^image\/(?:jpeg|png|webp|gif|avif|bmp|x-ms-bmp)(?:;|$)/i.test(response.headers.get("content-type") ?? "") ||
      Number(response.headers.get("content-length")) > coverLimit) {
    await response.body?.cancel();
    return null;
  }
  const reader = response.body?.getReader();
  if (!reader) return null;

  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > coverLimit) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
    return Buffer.concat(chunks, bytes);
  } finally {
    reader.releaseLock();
  }
}

async function isNonBlankImage(bytes: Buffer): Promise<boolean> {
  try {
    const image = sharp(bytes, { limitInputPixels: 16_000_000 });
    const { width, height } = await image.metadata();
    if (!width || !height || width < 32 || height < 40) return false;
    const sample = await image.flatten({ background: "#fff" }).resize(32, 32, { fit: "fill" }).toBuffer();
    const { channels } = await sharp(sample).stats();
    return channels.some((channel) => channel.stdev > 2);
  } catch {
    return false;
  }
}

export function createCoverResolver(googleKey?: string) {
  const issues: Issue[] = [];
  const requestTimes = new Map<Provider, number>();
  const blocked = new Set<Provider>();

  function issue(provider: Provider, kind: Issue["kind"], detail: string, retryAt?: number) {
    issues.push({ provider, kind, detail, retryAt });
  }

  async function request(provider: Provider, url: string, googleMetadata = false) {
    if (blocked.has(provider)) return null;
    // Sequential lookups leave at least one second between requests to either provider.
    const wait = (requestTimes.get(provider) ?? 0) + 1100 - Date.now();
    if (wait > 0) await delay(wait);
    requestTimes.set(provider, Date.now());

    const headers: Record<string, string> = { "User-Agent": userAgent };
    if (googleMetadata && googleKey) headers["X-Goog-Api-Key"] = googleKey;

    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(6500) });
      if (response.ok) return response;
      await response.body?.cancel();
      if (unavailable.has(response.status)) return null;

      const retryAfter = response.headers.get("retry-after");
      const rateLimited = response.status === 429 ||
        (provider === "Open Library" && response.status === 403 && url.startsWith("https://covers.openlibrary.org/")) ||
        Boolean(retryAfter);
      if (rateLimited) {
        blocked.add(provider);
        const now = Date.now();
        const requestedRetry = retryAfter && /^\d+$/.test(retryAfter)
          ? now + Number(retryAfter) * 1000
          : Date.parse(retryAfter ?? "");
        const retryAt = Number.isFinite(requestedRetry) ? Math.max(now + 60_000, requestedRetry) : now + 5 * 60_000;
        issue(provider, "rate limit", `HTTP ${response.status}; skipped further requests this run`, retryAt);
      } else if (googleMetadata && [400, 401, 403].includes(response.status)) {
        blocked.add(provider);
        issue(provider, "configuration", `HTTP ${response.status}; check the Books API key and quota`);
      } else {
        issue(provider, "temporary", `HTTP ${response.status}`);
      }
    } catch {
      issue(provider, "temporary", "Network request failed or timed out");
    }
    return null;
  }

  async function verify(provider: Provider, url: string | null, source: CoverSource): Promise<Cover | null> {
    if (!url) return null;
    const response = await request(provider, url);
    if (!response) return null;
    try {
      const bytes = await readImage(response);
      return bytes && await isNonBlankImage(bytes) ? { coverUrl: url, coverSource: source } : null;
    } catch {
      issue(provider, "temporary", "Cover download was interrupted");
      return null;
    }
  }

  async function search<T>(provider: Provider, url: string, googleMetadata = false): Promise<T | null> {
    const response = await request(provider, url, googleMetadata);
    if (!response) return null;
    try {
      return await response.json() as T;
    } catch {
      issue(provider, "temporary", "Search returned an unreadable response");
      return null;
    }
  }

  async function searchOpenLibrary(book: Book) {
    if (!book.author) return null;
    const url = endpoint("https://openlibrary.org/search.json", {
      title: book.title,
      author: book.author,
      fields: "title,author_name,cover_i",
      limit: "5",
    });
    const data = await search<{ docs?: SearchResult[] }>("Open Library", url);
    for (const result of data?.docs ?? []) {
      if (!result.cover_i || !Number.isSafeInteger(result.cover_i) || result.cover_i < 1 ||
          !matchesBook(book, result.title, result.author_name)) continue;
      const cover = await verify("Open Library", openLibraryCover("id", result.cover_i), "open-library-search");
      if (cover) return cover;
    }
    return null;
  }

  async function searchGoogle(book: Book, query: string, source: "google-books-isbn" | "google-books-search") {
    const url = endpoint("https://www.googleapis.com/books/v1/volumes", {
      q: query,
      printType: "books",
      maxResults: "5",
      fields: "items(volumeInfo(title,authors,imageLinks))",
    });
    const data = await search<{ items?: GoogleVolume[] }>("Google Books", url, true);
    for (const { volumeInfo } of data?.items ?? []) {
      if (!volumeInfo || !matchesBook(book, volumeInfo.title, volumeInfo.authors)) continue;
      const links = volumeInfo.imageLinks;
      const cover = await verify("Google Books", googleImageUrl(links?.thumbnail) ?? googleImageUrl(links?.smallThumbnail), source);
      if (cover) return cover;
    }
    return null;
  }

  async function resolve(book: Book, override?: string): Promise<CoverLookup> {
    const priorIssues = issues.length;
    const isbn13 = normalizeIsbn(book.isbn13, 13);
    const isbn10 = normalizeIsbn(book.isbn, 10);
    const manual = override === undefined ? null : await verify("Manual override", httpsCoverUrl(override), "manual");
    const cover = manual ??
      (isbn13 ? await verify("Open Library", openLibraryCover("isbn", isbn13), "open-library-isbn13") : null) ??
      (isbn10 ? await verify("Open Library", openLibraryCover("isbn", isbn10), "open-library-isbn10") : null) ??
      await searchOpenLibrary(book) ??
      (googleKey && book.author
        ? (isbn13 ? await searchGoogle(book, `isbn:${isbn13}`, "google-books-isbn") : null) ??
          (isbn10 ? await searchGoogle(book, `isbn:${isbn10}`, "google-books-isbn") : null) ??
          await searchGoogle(book, `intitle:${book.title.replace(/["+]/g, " ")} inauthor:${book.author.replace(/["+]/g, " ")}`, "google-books-search")
        : null);

    return {
      cover,
      deferred: !cover && (issues.length !== priorIssues || blocked.size > 0),
      invalidOverride: override !== undefined && !manual,
    };
  }

  return { resolve, issues };
}
