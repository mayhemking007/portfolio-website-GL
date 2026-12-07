import { readFileSync } from "node:fs";
import { parse } from "csv-parse/sync";
import type { Book } from "../lib/bookshelf";
import { bookshelfFile, httpsCoverUrl, normalizeIsbn, readBooks, writeJson } from "./bookshelf-files.ts";

const input = new URL("../data/goodreads_library_export.csv", import.meta.url);

function text(value: string | undefined): string | null {
  return value?.trim() || null;
}

function positiveNumber(value: string | undefined): number | null {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

function parseRating(value: string | undefined, personal = false): number | null {
  const rating = positiveNumber(value);
  return rating !== null && rating <= 5 && (!personal || Number.isInteger(rating)) ? rating : null;
}

function parseDate(value: string | undefined): string | null {
  const match = /^(\d{4})[/\-](\d{1,2})[/\-](\d{1,2})$/.exec(value?.trim() ?? "");
  if (!match) return null;
  const [, year, month, day] = match;
  const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const date = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== iso ? null : iso;
}

function importBooks(previousBooks: Map<string, Book>): Book[] {
  const source = readFileSync(input, "utf8");
  if (!source.trim()) throw new Error("The Goodreads export is empty.");

  const rows: Record<string, string | undefined>[] = parse(source, {
    bom: true,
    skip_empty_lines: true,
    columns: (headers: string[]) => {
      const required = ["Book Id", "Title", "Author", "Exclusive Shelf"];
      if (!required.every((field) => headers.includes(field))) {
        throw new Error("Expected a Goodreads CSV export with Book Id, Title, Author, and Exclusive Shelf columns.");
      }
      return headers;
    },
  });

  const books: Book[] = [];
  for (const [index, row] of rows.entries()) {
    const status = text(row["Exclusive Shelf"]);
    // Keep to-read and other unpublished shelves in the private export.
    if (status !== "read" && status !== "currently-reading" && status !== "did-not-finish") continue;

    const id = text(row["Book Id"]);
    const title = text(row["Title"]);
    if (!id || !/^\d+$/.test(id) || !title) {
      throw new Error(`Missing or invalid Book Id or Title in Goodreads record ${index + 1}.`);
    }

    const previous = previousBooks.get(id);
    const previousCover = httpsCoverUrl(previous?.coverUrl);
    books.push({
      id,
      title,
      author: text(row.Author),
      isbn: normalizeIsbn(row.ISBN, 10),
      isbn13: normalizeIsbn(row.ISBN13, 13),
      rating: parseRating(row["My Rating"], true),
      averageRating: parseRating(row["Average Rating"]),
      pages: positiveNumber(row["Number of Pages"]),
      publicationYear: positiveNumber(row["Year Published"]) ?? positiveNumber(row["Original Publication Year"]),
      status,
      dateRead: parseDate(row["Date Read"]),
      dateAdded: parseDate(row["Date Added"]),
      coverUrl: previousCover ?? httpsCoverUrl(text(row["Cover Image URL"]) ?? text(row["Cover URL"])),
      coverSource: previousCover ? previous?.coverSource ?? null : null,
    });
  }
  return books;
}

function main() {
  const books = importBooks(new Map(readBooks().map((book) => [book.id, book])));
  writeJson(bookshelfFile, books);
  console.log(`Imported ${books.length} books into data/bookshelf.json.`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
