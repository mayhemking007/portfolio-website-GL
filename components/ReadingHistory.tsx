"use client";

import { useRef, useState } from "react";
import { filterReadingHistory, getYearRead, readingYears, type Book, type BookSort } from "@/lib/bookshelf";
import BookCard from "./BookCard";

const controlClass = "h-9 min-w-0 rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)] px-2.5 text-sm text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]";
const fieldClass = `${controlClass} w-full`;
const pageButtonClass = `${controlClass} enabled:hover:border-[var(--accent)] disabled:opacity-50`;
const pageSize = 12;

export default function ReadingHistory({ books, separated = false }: { books: readonly Book[]; separated?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const [filters, setFilters] = useState({ query: "", rating: "", year: "", sort: "recent" as BookSort });
  const [page, setPage] = useState(1);
  const results = filterReadingHistory(books, filters);
  const pageCount = Math.ceil(results.length / pageSize);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const start = (currentPage - 1) * pageSize;
  const end = Math.min(start + pageSize, results.length);

  function updateFilters(next: Partial<typeof filters>) {
    setFilters((current) => ({ ...current, ...next }));
    setPage(1);
  }

  function goToPage(nextPage: number) {
    if (nextPage === currentPage) return;
    setPage(nextPage);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "start" });
  }

  return (
    <section aria-labelledby="finished-heading" className={separated ? "border-t border-[var(--border-default)] pt-6 sm:pt-8" : undefined}>
      <h2 ref={heading} id="finished-heading" tabIndex={-1} className="scroll-mt-4 text-xl font-semibold tracking-tight">Finished</h2>
      <div className="mt-3 grid grid-cols-2 gap-2 @min-[21rem]:grid-cols-3 @min-[39rem]:grid-cols-[minmax(12rem,1fr)_auto_auto_auto]">
        <label className="col-span-full @min-[39rem]:col-span-1">
          <span className="sr-only">Search by title or author</span>
          <input type="search" value={filters.query} placeholder="Search title or author" onChange={(event) => updateFilters({ query: event.target.value })} className={fieldClass} />
        </label>
        <label>
          <span className="sr-only">Personal rating</span>
          <select value={filters.rating} onChange={(event) => updateFilters({ rating: event.target.value })} className={fieldClass}>
            <option value="">All ratings</option>
            {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} {value === 1 ? "star" : "stars"}</option>)}
            <option value="unrated">Unrated</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Year read</span>
          <select value={filters.year} onChange={(event) => updateFilters({ year: event.target.value })} className={fieldClass}>
            <option value="">All years</option>
            {readingYears(books).map((value) => <option key={value} value={value}>{value}</option>)}
            {books.some((book) => !getYearRead(book)) && <option value="unknown">Unknown year</option>}
          </select>
        </label>
        <label className="col-span-2 @min-[21rem]:col-span-1">
          <span className="sr-only">Sort finished books</span>
          <select value={filters.sort} onChange={(event) => updateFilters({ sort: event.target.value as BookSort })} className={fieldClass}>
            <option value="recent">Recently read</option>
            <option value="rating">Highest rated</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
          </select>
        </label>
      </div>

      <p role="status" className="my-3 text-xs text-[var(--foreground-muted)]">
        {pageCount > 1 ? `${start + 1}–${end} of ` : ""}
        {results.length} {results.length === 1 ? "book" : "books"}
      </p>

      {results.length ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 @min-[28rem]:grid-cols-3 @min-[40rem]:grid-cols-4 @min-[51rem]:grid-cols-5 @min-[60rem]:grid-cols-6">
          {results.slice(start, end).map((book) => <BookCard key={book.id} book={book} showReadingDetails />)}
        </ul>
      ) : (
        <p className="rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)] p-4 text-sm text-[var(--foreground-muted)]">
          No books match your search or filters.
        </p>
      )}
      {pageCount > 1 && (
        <nav aria-label="Finished books pagination" className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
          <button type="button" aria-label="Previous page" className={`${pageButtonClass} inline-flex min-w-8 items-center justify-center gap-1`} disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)}>
            <span aria-hidden="true">‹</span>
            <span className="hidden @min-[23rem]:inline">Previous</span>
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
            <button
              key={number}
              type="button"
              aria-label={`Page ${number}`}
              aria-current={number === currentPage ? "page" : undefined}
              className={`${pageButtonClass} min-w-8 tabular-nums aria-[current=page]:border-[var(--accent)] aria-[current=page]:bg-[color-mix(in_srgb,var(--accent)_12%,var(--background))] aria-[current=page]:font-semibold aria-[current=page]:text-[var(--accent)]`}
              onClick={() => goToPage(number)}
            >
              {number}
            </button>
          ))}
          <button type="button" aria-label="Next page" className={`${pageButtonClass} inline-flex min-w-8 items-center justify-center gap-1`} disabled={currentPage === pageCount} onClick={() => goToPage(currentPage + 1)}>
            <span className="hidden @min-[23rem]:inline">Next</span>
            <span aria-hidden="true">›</span>
          </button>
        </nav>
      )}
    </section>
  );
}
