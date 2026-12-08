import type { Article, PublishingPlatform } from "@/lib/articleData";

const dateFormat = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const contentTypes = { article: "Article", thread: "Thread", note: "Note" };

export function PlatformIcon({ kind }: { kind: PublishingPlatform["kind"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0">
      {kind === "medium" ? (
        <><circle cx="6.8" cy="12" r="6.1" /><ellipse cx="16.1" cy="12" rx="3.1" ry="5.8" /><ellipse cx="22" cy="12" rx="1.5" ry="5.2" /></>
      ) : kind === "x" ? (
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.4l7.3-8.4L2 2h6.5l4.5 6.8L18.9 2ZM17.8 20h1.7L7.6 3.9H5.8L17.8 20Z" />
      ) : (
        <path d="M7 3h7l5 5v13H5V3h2Zm5 2H7v14h10V9h-5V5ZM9 12h6v1.5H9V12Zm0 3h6v1.5H9V15Z" />
      )}
    </svg>
  );
}

export function ExternalArrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function ArticleCard({ article }: { article: Article }) {
  const { platform, publishedAt, readingTime } = article;
  const platformName = "name" in platform ? platform.name : platform.kind === "medium" ? "Medium" : "X";
  const titleId = `article-${article.id}`;
  const newTabId = `${titleId}-new-tab`;

  return (
    <article aria-labelledby={titleId}>
      <a
        href={article.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-labelledby={titleId}
        aria-describedby={newTabId}
        className="group block w-full min-w-0 wrap-anywhere rounded-lg border border-[var(--border-default)] bg-[var(--sidebar-bg)] p-4 motion-safe:transition-colors hover:border-[var(--repo-popover-border)] hover:bg-[var(--repo-popover-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs text-[var(--foreground-muted)]">
          <span>{contentTypes[article.type]} · {platformName}</span>
          {(publishedAt || readingTime !== undefined) && (
            <span className="ml-auto flex flex-wrap items-baseline gap-x-2">
              {publishedAt && <time dateTime={publishedAt}>{dateFormat.format(new Date(publishedAt))}</time>}
              {publishedAt && readingTime !== undefined && <span aria-hidden="true">·</span>}
              {readingTime !== undefined && <span>{readingTime} min read</span>}
            </span>
          )}
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 id={titleId} className="text-xl font-semibold tracking-tight group-hover:text-[var(--accent)] group-focus-visible:text-[var(--accent)] sm:text-2xl">{article.title}</h3>
          <span className="shrink-0 text-sm text-[var(--foreground-muted)]"><ExternalArrow /></span>
        </div>
        <p className="mt-1.5 text-sm leading-6">{article.description}</p>
        {article.tags.length > 0 && (
          <ul aria-label="Topics" className="mt-3 flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <li key={tag} className="rounded-md border border-[var(--border-default)] bg-[var(--background)] px-2 py-0.5 text-xs text-[var(--foreground-muted)]">{tag}</li>
            ))}
          </ul>
        )}
        <span id={newTabId} className="sr-only">Opens in a new tab</span>
      </a>
    </article>
  );
}
