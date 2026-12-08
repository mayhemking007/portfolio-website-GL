import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { getFolderByName } from "@/lib/fileTree";
import { folderToHref } from "@/lib/pathUtils";

export default function Breadcrumb({
  pathSegments,
  parentLinks,
}: {
  pathSegments: readonly string[];
  parentLinks?: Readonly<Record<string, string>>;
}) {
  const segments: { label: string; href?: string }[] = [
    { label: siteConfig.repo, href: "/" },
  ];

  pathSegments.forEach((label, index) => {
    const isParent = index < pathSegments.length - 1;
    const folder = isParent && getFolderByName(label);
    const href = isParent ? parentLinks?.[label] ?? (folder ? folderToHref(folder.name) : undefined) : undefined;
    segments.push({ label, href });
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
              <span aria-current={i === segments.length - 1 ? "page" : undefined} className="text-[var(--foreground)]">{s.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
