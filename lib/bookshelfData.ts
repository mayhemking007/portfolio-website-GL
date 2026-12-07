import library from "../data/bookshelf.json";
import type { Book } from "./bookshelf";

const books = library as readonly Book[];

export const completedBooks = books.filter((book) => book.status === "read");

export const currentlyReadingBooks = books
  .filter((book) => book.status === "currently-reading")
  .sort((a, b) => (b.dateAdded ?? "").localeCompare(a.dateAdded ?? ""));

export const unfinishedBooks = books.filter((book) => book.status === "did-not-finish");
