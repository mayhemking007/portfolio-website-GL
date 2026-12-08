"use client";

import Image from "next/image";
import { useState } from "react";
import { getYearRead, type Book } from "@/lib/bookshelf";
import StarIcon from "./icons/StarIcon";

export default function BookCard({ book, showReadingDetails = false }: { book: Book; showReadingDetails?: boolean }) {
  const [coverFailed, setCoverFailed] = useState(false);
  const year = getYearRead(book);

  return (
    <li className="min-w-0">
      <a
        href={`https://www.goodreads.com/book/show/${book.id}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)] group-hover:border-[var(--accent)]">
          <div aria-hidden="true" className="flex h-full flex-col justify-center gap-2 border-l-4 border-[var(--border-default)] px-3 text-center">
            <span className="mx-auto h-px w-7 bg-[var(--border-default)]" />
            <span className="line-clamp-5 wrap-anywhere font-serif text-base font-semibold leading-tight">{book.title}</span>
            {book.author && <span className="line-clamp-2 text-xs text-[var(--foreground-muted)]">{book.author}</span>}
          </div>
          {book.coverUrl && !coverFailed && (
            <Image
              src={book.coverUrl}
              alt=""
              width={180}
              height={270}
              loading="lazy"
              unoptimized
              onError={() => setCoverFailed(true)}
              className="absolute inset-0 size-full bg-[var(--sidebar-bg)] object-cover"
            />
          )}
        </div>
        <p title={book.title} className="mt-2 line-clamp-2 wrap-anywhere text-sm font-medium leading-5 group-hover:text-[var(--accent)]">{book.title}</p>
        {book.author && <p className="line-clamp-1 text-xs leading-5 text-[var(--foreground-muted)]">{book.author}</p>}
        {showReadingDetails && (book.rating || year) && (
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-[var(--foreground-muted)]">
            {book.rating !== null && (
              <span className="inline-flex items-center gap-1">
                <StarIcon className="size-3 text-amber-700 [.dark_&]:text-amber-400" />
                <span className="sr-only">Rated </span>{book.rating}/5
              </span>
            )}
            {year && <span><span className="sr-only">Read in </span>{year}</span>}
          </div>
        )}
        <span className="sr-only"> (opens Goodreads in a new tab)</span>
      </a>
    </li>
  );
}
