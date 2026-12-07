import { randomUUID } from "node:crypto";
import { readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import type { Book } from "../lib/bookshelf";

export const bookshelfFile = new URL("../data/bookshelf.json", import.meta.url);

export function readJson<T>(file: URL, fallback: T): T {
  try {
    return JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw error;
  }
}

export function writeJson(file: URL, value: unknown) {
  const temporary = new URL(`./.bookshelf-${randomUUID()}.tmp`, file);
  try {
    writeFileSync(temporary, JSON.stringify(value, null, 2) + "\n");
    renameSync(temporary, file);
  } finally {
    rmSync(temporary, { force: true });
  }
}

export function readBooks(): Book[] {
  return readJson<Book[]>(bookshelfFile, []).map((book) => ({
    ...book,
    coverSource: book.coverSource ?? null,
  }));
}

export function normalizeIsbn(value?: string | null, length?: 10 | 13): string | null {
  // Goodreads often exports an Excel literal such as ="0141439513".
  const isbn = value?.trim().replace(/^=/, "").replace(/["'\s\p{Dash_Punctuation}]/gu, "").toUpperCase();
  if (!isbn || (length && isbn.length !== length)) return null;
  return /^(?:\d{9}[\dX]|\d{13})$/.test(isbn) ? isbn : null;
}

export function httpsCoverUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}
