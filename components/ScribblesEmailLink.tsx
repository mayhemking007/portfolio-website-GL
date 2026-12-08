import { siteConfig } from "@/lib/siteConfig";

export function scribblesEmailHref(subject?: string) {
  return subject ? `${siteConfig.emailUrl}?subject=${encodeURIComponent(subject)}` : siteConfig.emailUrl;
}

export const scribblesLinkClass = "rounded-sm text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

export default function ScribblesEmailLink({ subject, arrow }: { subject?: string; arrow?: boolean }) {
  return (
    <a href={scribblesEmailHref(subject)} className={`inline-flex items-center gap-1.5 text-sm ${scribblesLinkClass}`}>
      <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
      Write to me
      {arrow && <span aria-hidden="true">↗</span>}
    </a>
  );
}
