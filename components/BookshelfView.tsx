import { readingStats, type Book } from "@/lib/bookshelf";
import { completedBooks, currentlyReadingBooks, unfinishedBooks } from "@/lib/bookshelfData";
import BookCard from "./BookCard";
import ReadingHistory from "./ReadingHistory";

function FeaturedShelf({ id, title, books, className }: { id: string; title: string; books: readonly Book[]; className?: string }) {
  if (!books.length) return null;

  return (
    <section aria-labelledby={id} className={className}>
      <h2 id={id} className="text-xl font-semibold tracking-tight">{title}</h2>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-5 @min-[28rem]:grid-cols-[repeat(auto-fill,minmax(8.5rem,10rem))]">
        {books.map((book) => <BookCard key={book.id} book={book} />)}
      </ul>
    </section>
  );
}

export default function BookshelfView() {
  const year = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date());
  const { finished, pages, thisYear, averageRating } = readingStats(completedBooks, year);
  const stats = [
    { label: "Books read", value: finished },
    { label: "Total pages read", value: pages },
    { label: "Books read this year", value: thisYear },
    { label: "Average personal rating", value: averageRating === null ? null : `${averageRating.toFixed(1)}/5` },
  ];

  return (
    <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-9">
      <div className="@container mx-auto max-w-[65rem] space-y-7">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl">Bookshelf</h1>
          <p className="mt-2 leading-7 text-[var(--foreground-muted)]">
            Books I&apos;ve loved, books I&apos;ve abandoned, and everything in between.
          </p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-6 text-[var(--foreground-muted)]">
            <span>Always up for a good book recommendation.</span>
            <a
              href="https://www.goodreads.com/sarthak_22"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-[var(--accent)] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span aria-hidden="true" className="mr-1.5 inline-flex size-4 items-center justify-center rounded-sm bg-[#f4f1ea] font-sans text-sm leading-none text-[#382110]">g</span>
              Let&apos;s be book buddies on Goodreads{" "}
              <svg aria-hidden="true" className="inline size-3 align-[-0.05em]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 11 11 5M5 5h6v6" />
              </svg>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </header>
        <dl aria-label="Reading statistics" className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[var(--border-default)] py-3 @min-[36rem]:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs text-[var(--foreground-muted)]">{label}</dt>
              <dd className="mt-1 text-xl font-semibold tabular-nums">
                {typeof value === "number" ? value.toLocaleString("en") : value ?? "—"}
              </dd>
            </div>
          ))}
        </dl>

        <FeaturedShelf id="currently-reading-heading" title="Currently reading" books={currentlyReadingBooks} />
        <ReadingHistory books={completedBooks} separated={currentlyReadingBooks.length > 0} />
        <FeaturedShelf id="did-not-finish-heading" title="Did not finish" books={unfinishedBooks} className="border-t border-[var(--border-default)] pt-6 sm:pt-8" />
      </div>
    </main>
  );
}
