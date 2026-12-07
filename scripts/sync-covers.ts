import type { Book } from "../lib/bookshelf";
import { bookshelfFile, httpsCoverUrl, readBooks, readJson, writeJson } from "./bookshelf-files.ts";
import { createCoverResolver } from "./cover-providers.ts";

type Attempt = { fingerprint: string; checkedAt: number; retryAfter: number };
type CoverFields = Pick<Book, "coverUrl" | "coverSource">;

const overridesFile = new URL("../data/cover-overrides.json", import.meta.url);
const cacheFile = new URL("../data/.cover-sync-cache.json", import.meta.url);
const defaultLimit = 12;

function options(args: string[]) {
  let limit = defaultLimit;
  let force = false;
  for (const arg of args) {
    if (arg === "--force" || arg === "--force-refresh") {
      force = true;
    } else if (/^--limit=\d+$/.test(arg)) {
      limit = Number(arg.slice("--limit=".length));
      if (limit < 1 || limit > 20) throw new Error("The cover sync batch size must be between 1 and 20.");
    } else {
      throw new Error(`Unknown option: ${arg}. Use --force or --limit=12.`);
    }
  }
  return { force, limit };
}

function bookIdentity(book: Book) {
  return JSON.stringify([book.title, book.author, book.isbn13, book.isbn]);
}

function verifiedCover(book: Book) {
  return Boolean(book.coverSource && httpsCoverUrl(book.coverUrl));
}

function readOverrides() {
  const entries = readJson<Record<string, string>>(overridesFile, {});
  if (!entries || typeof entries !== "object" || Array.isArray(entries) ||
      Object.entries(entries).some(([id, value]) => !/^\d+$/.test(id) || typeof value !== "string")) {
    throw new Error("data/cover-overrides.json must map Goodreads IDs to cover URL strings.");
  }
  return entries;
}

async function main() {
  const { force, limit } = options(process.argv.slice(2));
  const googleKey = process.env.GOOGLE_BOOKS_API_KEY?.trim();
  const books = readBooks();
  if (!books.length) throw new Error("No books found. Run npm run sync:books first.");

  const overrides = readOverrides();
  const cache = readJson<Record<string, Attempt>>(cacheFile, {});
  const resolver = createCoverResolver(googleKey);
  const now = Date.now();
  const rateLimit = cache["$rate-limit"];
  const updates = new Map<string, { original: Book; fields: CoverFields }>();
  const candidates = [];

  for (const book of books) {
    const override = overrides[book.id];
    const overrideChanged = override !== undefined
      ? book.coverSource !== "manual" || httpsCoverUrl(override) !== book.coverUrl
      : book.coverSource === "manual";
    if (!force && verifiedCover(book) && !overrideChanged) continue;

    const fingerprint = JSON.stringify([bookIdentity(book), override ?? null, Boolean(googleKey)]);
    const previous = cache[book.id];
    if (!force && previous?.fingerprint === fingerprint && previous.retryAfter > now) continue;
    candidates.push({
      book,
      override,
      overrideChanged,
      fingerprint,
      lastCheck: previous?.fingerprint === fingerprint ? previous.checkedAt : 0,
    });
  }

  candidates.sort((a, b) =>
    Number(b.overrideChanged) - Number(a.overrideChanged) ||
    a.lastCheck - b.lastCheck ||
    Number(Boolean(a.book.coverUrl)) - Number(Boolean(b.book.coverUrl)),
  );
  let openLibrary = 0;
  let google = 0;
  let manual = 0;
  let processed = 0;

  const coolingDown = rateLimit?.retryAfter > now;
  if (coolingDown) console.log(`Provider cooldown: retry after ${new Date(rateLimit.retryAfter).toISOString()}.`);

  for (const { book, override, fingerprint } of coolingDown ? [] : candidates.slice(0, limit)) {
    processed++;
    const alreadyVerified = verifiedCover(book);
    const { cover, deferred, invalidOverride } = await resolver.resolve(book, override);
    if (invalidOverride) console.warn(`Override could not be validated for ${book.id} (${book.title}).`);

    const checkedAt = Date.now();
    cache[book.id] = {
      fingerprint,
      checkedAt,
      retryAfter: checkedAt + (deferred ? 20 * 60_000 : 24 * 60 * 60_000),
    };

    if (cover) {
      updates.set(book.id, { original: book, fields: cover });
      if (cover.coverSource === "manual") manual++;
      else if (cover.coverSource.startsWith("open-library")) openLibrary++;
      else google++;
    } else if (!deferred || (alreadyVerified && book.coverSource === "manual" && override === undefined)) {
      updates.set(book.id, { original: book, fields: { coverUrl: null, coverSource: null } });
    }

    // Stop this batch if a provider asks us to slow down. Leave later books for a future run.
    const limited = resolver.issues.find((issue) => issue.kind === "rate limit");
    if (limited?.retryAt) {
      cache["$rate-limit"] = { fingerprint: "", checkedAt, retryAfter: limited.retryAt };
      break;
    }
  }

  const latest = readBooks();
  const updated = latest.map((book) => {
    const update = updates.get(book.id);
    return update && bookIdentity(book) === bookIdentity(update.original) &&
        book.coverUrl === update.original.coverUrl && book.coverSource === update.original.coverSource
      ? { ...book, ...update.fields }
      : book;
  });

  if (updates.size) writeJson(bookshelfFile, updated);
  if (processed) writeJson(cacheFile, cache);

  const original = new Map(books.map((book) => [book.id, book]));
  const retained = updated.filter((book) => {
    const previous = original.get(book.id);
    return previous && verifiedCover(previous) &&
      previous.coverUrl === book.coverUrl && previous.coverSource === book.coverSource;
  }).length;
  const unresolved = updated.filter((book) => !verifiedCover(book));
  const failures = resolver.issues.filter((issue) => issue.kind !== "configuration");

  console.log([
    `Books processed: ${processed} of ${books.length}`,
    `Previously resolved covers retained: ${retained}`,
    `Resolved through Open Library: ${openLibrary}`,
    `Resolved through Google Books: ${google}`,
    `Manual overrides applied: ${manual}`,
    `Unresolved books: ${unresolved.length}`,
    `Temporary API or rate-limit failures: ${failures.length}`,
  ].join("\n"));
  if (!googleKey) console.log("Google Books skipped: set GOOGLE_BOOKS_API_KEY to enable that fallback.");
  for (const issue of resolver.issues) console.log(`  ${issue.provider} (${issue.kind}): ${issue.detail}`);
  for (const book of unresolved) console.log(`  ${book.title} — ${book.author ?? "Unknown author"} (Goodreads ${book.id})`);
  if (candidates.length > processed) console.log(`${candidates.length - processed} eligible books remain for a later run.`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
