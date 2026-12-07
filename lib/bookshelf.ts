export type CoverSource =
  | "manual"
  | "open-library-isbn13"
  | "open-library-isbn10"
  | "open-library-search"
  | "google-books-isbn"
  | "google-books-search";

export type Book = {
  id: string;
  title: string;
  author: string | null;
  isbn: string | null;
  isbn13: string | null;
  rating: number | null;
  averageRating: number | null;
  pages: number | null;
  publicationYear: number | null;
  status: "read" | "currently-reading" | "did-not-finish";
  dateRead: string | null;
  dateAdded: string | null;
  coverUrl: string | null;
  coverSource: CoverSource | null;
};

export type BookSort = "recent" | "rating" | "title" | "author";

type HistoryFilters = {
  query: string;
  rating: string;
  year: string;
  sort: BookSort;
};

export function getYearRead(book: Book) {
  return book.dateRead?.slice(0, 4) ?? null;
}

function compareTitles(a: Book, b: Book) {
  return a.title.localeCompare(b.title, "en", { sensitivity: "base" });
}

function compareRecentlyRead(a: Book, b: Book) {
  return (b.dateRead ?? "").localeCompare(a.dateRead ?? "") || compareTitles(a, b);
}

export function readingYears(books: readonly Book[]) {
  return [...new Set(books.flatMap((book) => getYearRead(book) ?? []))].sort().reverse();
}

export function readingStats(books: readonly Book[], year: string) {
  const rated = books.flatMap((book) => book.rating ?? []);
  const pages = books.flatMap((book) => book.pages ?? []);

  return {
    finished: books.length,
    pages: pages.length ? pages.reduce((total, count) => total + count, 0) : null,
    thisYear: books.filter((book) => getYearRead(book) === year).length,
    averageRating: rated.length ? rated.reduce((total, rating) => total + rating, 0) / rated.length : null,
  };
}

export function filterReadingHistory(books: readonly Book[], filters: HistoryFilters) {
  const query = filters.query.trim().toLocaleLowerCase();
  const matches = books.filter((book) =>
    (!query || book.title.toLocaleLowerCase().includes(query) || book.author?.toLocaleLowerCase().includes(query)) &&
    (filters.rating === "" || filters.rating === (book.rating?.toString() ?? "unrated")) &&
    (filters.year === "" || filters.year === (getYearRead(book) ?? "unknown")),
  );

  return matches.sort((a, b) => {
    switch (filters.sort) {
      case "title":
        return compareTitles(a, b);
      case "author":
        return (a.author ?? "\uffff").localeCompare(b.author ?? "\uffff", "en", { sensitivity: "base" }) || compareTitles(a, b);
      case "rating":
        return (b.rating ?? 0) - (a.rating ?? 0) || compareRecentlyRead(a, b);
      default:
        return compareRecentlyRead(a, b);
    }
  });
}
