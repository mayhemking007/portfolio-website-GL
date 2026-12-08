import ArticleCard, { ExternalArrow, PlatformIcon } from "./ArticleCard";
import { articles, mediumProfileUrl } from "@/lib/articleData";
import { siteConfig } from "@/lib/siteConfig";

const profiles = [
  { kind: "medium", label: "Medium", href: mediumProfileUrl },
  { kind: "x", label: "X", href: siteConfig.xUrl },
] as const;

const newestFirst = [...articles].sort((a, b) =>
  (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
);

export default function TechnicalWritingView() {
  return (
    <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-9">
      <div className="@container mx-auto max-w-[65rem] space-y-6">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl">Technical Writing</h1>
          <p className="mt-2 leading-7 text-[var(--foreground-muted)]">
            Writing about software, systems, and my evolving understanding of them.
          </p>
          <p className="mt-1 text-sm italic leading-6 text-[var(--foreground-muted)]">P.S. My thoughts change as I learn more.</p>
          <nav aria-label="Writing profiles" className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {profiles.map(({ kind, label, href }) => (
              <a key={kind} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-7 items-center gap-1.5 rounded-sm text-sm text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
                <PlatformIcon kind={kind} />
                <span className={kind === "x" ? "sr-only" : undefined}>{label}</span>
                <ExternalArrow /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </nav>
        </header>
        <section aria-labelledby="articles-heading">
          <h2 id="articles-heading" className="mb-3 text-xl font-semibold tracking-tight">Articles</h2>
          <ul className="grid gap-3">
            {newestFirst.map((article) => <li key={article.id}><ArticleCard article={article} /></li>)}
          </ul>
        </section>
      </div>
    </main>
  );
}
