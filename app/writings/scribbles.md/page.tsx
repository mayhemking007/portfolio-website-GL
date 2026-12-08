import AppShell from "@/components/AppShell";
import Breadcrumb from "@/components/Breadcrumb";
import ScribblesEmailLink, { scribblesEmailHref, scribblesLinkClass } from "@/components/ScribblesEmailLink";
import ScribblesList from "@/components/ScribblesList";
import { getWritingIndex } from "@/lib/scribblesContent";
import { getBreadcrumbPath } from "@/lib/fileTree";

export default async function ScribblesPage() {
  const pieces = await getWritingIndex();

  return (
    <AppShell currentPath="writings/scribbles.md">
      <Breadcrumb pathSegments={getBreadcrumbPath("writings/scribbles.md")} />
      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-9">
        <div className="@container mx-auto max-w-[65rem]">
          <header>
            <h1 className="text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl">Scribbles</h1>
            <p className="mt-2 leading-7 text-[var(--foreground-muted)]">Things I write when I&apos;m not writing code.</p>
            <p className="mt-1 text-sm italic leading-6 text-[var(--foreground-muted)]">Some finished stories, some unfinished thoughts, and everything in between.</p>
            <p className="mt-4 leading-7 text-[var(--foreground-muted)]">If something here stays with you, I&apos;d love to hear about it.</p>
            <p className="mt-1"><ScribblesEmailLink arrow /></p>
            <p className="mt-2 text-sm italic leading-6 text-[var(--foreground-muted)]">
              P.S. I can be a ghost, too. If you need one, <a href={scribblesEmailHref("Ghostwriting inquiry")} className={scribblesLinkClass}>write to me</a>.
            </p>
          </header>
          <ScribblesList pieces={pieces} />
        </div>
      </main>
    </AppShell>
  );
}
