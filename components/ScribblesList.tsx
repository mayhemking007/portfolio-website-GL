"use client";

import Link from "next/link";
import { useState } from "react";
import { writingHref, writingMetadata, writingTypes, type Writing } from "@/lib/scribbles";

const filters = ["all", "short-story", "poetry", "manuscript"] as const;

export default function ScribblesList({ pieces }: { pieces: readonly Writing[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const matches = filter === "all" ? pieces : pieces.filter((piece) => piece.type === filter);

  return (
    <section aria-labelledby="writings-heading" className="mt-7">
      <h2 id="writings-heading" className="text-xl font-semibold tracking-tight">Writings</h2>
      <div role="group" aria-label="Filter writings by category" className="mt-3 flex flex-wrap gap-2">
        {filters.map((option) => (
          <button key={option} type="button" aria-pressed={option === filter} onClick={() => setFilter(option)} className="min-h-8 cursor-pointer rounded-md border border-[var(--border-default)] px-2.5 text-sm text-[var(--foreground-muted)] hover:bg-[var(--sidebar-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] aria-pressed:bg-[var(--sidebar-bg)] aria-pressed:text-[var(--foreground)]">
            {option === "all" ? "All" : writingTypes[option].filter}
          </button>
        ))}
      </div>
      <p role="status" className="mt-3 text-xs text-[var(--foreground-muted)]">
        {matches.length} {matches.length === 1 ? "piece" : "pieces"}
      </p>
      {matches.length === 0 ? (
        <p className="mt-3 border-t border-[var(--border-default)] pt-4 text-sm text-[var(--foreground-muted)]">
          {pieces.length ? "No pieces in this category yet." : "Nothing on these pages yet. More to come."}
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
          {matches.map((piece) => (
            <li key={piece.slug}>
              <Link href={writingHref(piece.slug)} className="group flex items-start justify-between gap-4 py-4 hover:bg-[var(--sidebar-bg)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                <div className="min-w-0">
                  <h3 className="text-lg font-medium group-hover:text-[var(--accent)]">{piece.title}</h3>
                  <p className="mt-1 text-xs text-[var(--foreground-muted)]">{writingMetadata(piece).join(" · ")}</p>
                  {piece.description && <p className="mt-2 text-sm leading-6">{piece.description}</p>}
                </div>
                <span aria-hidden="true" className="mr-2 shrink-0 text-[var(--foreground-muted)]">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
