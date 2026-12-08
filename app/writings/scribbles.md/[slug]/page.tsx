import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import AppShell from "@/components/AppShell";
import Breadcrumb from "@/components/Breadcrumb";
import ScribblesEmailLink, { scribblesLinkClass } from "@/components/ScribblesEmailLink";
import { markdownComponents } from "@/components/markdownComponents";
import { scribblesHref, writingHref, writingMetadata } from "@/lib/scribbles";
import { getWritingPieces } from "@/lib/scribblesContent";
import { getBreadcrumbPath } from "@/lib/fileTree";

const linkClass = "rounded-sm text-sm text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

export async function generateStaticParams() {
  return (await getWritingPieces()).map(({ metadata }) => ({ slug: metadata.slug }));
}

export default async function ReadingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pieces = await getWritingPieces();
  const piece = pieces.find(({ metadata }) => metadata.slug === slug);
  if (!piece) notFound();

  const { metadata, body } = piece;
  const chapters = metadata.manuscript && metadata.chapter !== undefined
    ? pieces.map((item) => item.metadata)
        .filter((item) => item.manuscript === metadata.manuscript && item.chapter !== undefined)
        .sort((a, b) => (a.chapter ?? 0) - (b.chapter ?? 0) || a.slug.localeCompare(b.slug))
    : [];
  const index = chapters.findIndex((item) => item.slug === slug);
  const readerMetadata = index >= 0
    ? { ...metadata, chapter: undefined, readingTime: undefined }
    : metadata;
  const totalReadingTime = index === 0
    ? chapters.reduce((total, chapter) => total + (chapter.readingTime ?? 0), 0)
    : 0;
  const previous = index > 0 ? chapters[index - 1] : undefined;
  const next = index >= 0 ? chapters[index + 1] : undefined;

  return (
    <AppShell currentPath="writings/scribbles.md">
      <Breadcrumb pathSegments={[...getBreadcrumbPath("writings/scribbles.md"), metadata.title]} parentLinks={{ "scribbles.md": scribblesHref }} />
      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-10">
        <article className="mx-auto min-w-0 max-w-[44rem] wrap-anywhere">
          <Link href={scribblesHref} className={linkClass}><span aria-hidden="true">← </span>Back to Scribbles</Link>
          <header className="mb-7 mt-5">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{metadata.title}</h1>
            <p className="mt-2 text-sm">By <Link href="/" className={`font-medium ${scribblesLinkClass}`}>Sarthak Chaturvedi</Link></p>
            <p className="mt-2 text-sm text-[var(--foreground-muted)]">{writingMetadata(readerMetadata).join(" · ")}</p>
            {index === 0 && (
              <p className="mt-1 text-sm text-[var(--foreground-muted)]">
                {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}
                {totalReadingTime > 0 && ` · ${totalReadingTime} min total read time`}
              </p>
            )}
          </header>
          <div className="wrap-anywhere font-[Georgia,serif] text-[17px] leading-[1.85] sm:text-[18px] [&_blockquote]:my-5 [&_blockquote]:border-l-2 [&_blockquote]:border-[var(--border-default)] [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:my-5 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:my-4 [&_h3]:text-xl [&_h3]:font-semibold [&_hr]:mx-auto [&_hr]:my-8 [&_hr]:w-16 [&_hr]:border-[var(--border-default)] [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-5 [&_ul]:my-5 [&_ul]:list-disc [&_ul]:pl-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
              a: markdownComponents.a,
              img: markdownComponents.img,
              table: markdownComponents.table,
              pre: markdownComponents.pre,
              h1: ({ children }) => <h2>{children}</h2>,
              p: ({ children }) => <p className={metadata.type === "poetry" ? "whitespace-pre-wrap" : undefined}>{children}</p>,
            }}>{body}</ReactMarkdown>
          </div>
          <div className="mt-8">
            <p aria-hidden="true" className="text-center font-[Georgia,serif] text-lg tracking-[0.35em] text-[var(--foreground-muted)]">***</p>
            <hr className="mt-4 border-[var(--border-default)]" />
          </div>
          <footer className="mt-6 space-y-1.5 text-center text-sm leading-6 text-[var(--foreground-muted)]">
            <p className="italic">Thank you for reading.</p>
            <p>I&apos;d love to know what you thought.</p>
            <p><ScribblesEmailLink subject={`Regarding ${metadata.title}`} /></p>
          </footer>
          {(previous || next) && (
            <nav aria-label="Manuscript chapters" className="mt-4 flex flex-wrap justify-between gap-4">
              {previous && <Link href={writingHref(previous.slug)} rel="prev" className={`${linkClass} min-w-0`}>← Previous chapter: {previous.title}</Link>}
              {next && <Link href={writingHref(next.slug)} rel="next" className={`ml-auto min-w-0 ${linkClass}`}>Next chapter: {next.title} →</Link>}
            </nav>
          )}
        </article>
      </main>
    </AppShell>
  );
}
