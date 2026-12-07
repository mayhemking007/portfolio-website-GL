import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { getFolderByName } from "@/lib/fileTree";
import { folderToHref } from "@/lib/pathUtils";

export default function Breadcrumb({
  pathSegments,
}: {
  pathSegments: readonly string[];
}) {
  const segments: { label: string; href?: string }[] = [
    { label: siteConfig.repo, href: "/" },
  ];

  pathSegments.forEach((label, index) => {
    const folder = index < pathSegments.length - 1 && getFolderByName(label);
    segments.push({ label, href: folder ? folderToHref(folder.name) : undefined });
  });

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-[var(--border-default)] bg-[var(--background)] px-4 py-2 font-mono text-sm text-[var(--foreground-muted)]"
    >
      <ol className="flex flex-wrap items-center gap-1">
        {segments.map((s, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <span className="select-none">/</span>}
            {s.href ? (
              <Link
                href={s.href}
                className="text-[var(--accent)] hover:underline"
              >
                {s.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-[var(--foreground)]">{s.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
