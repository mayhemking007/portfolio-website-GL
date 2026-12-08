import { siteConfig } from "@/lib/siteConfig";
import ForkButton from "./ForkButton";
import StarButton from "./StarButton";

export default function RepoActions({ className }: { className: string }) {
  const { githubRepoUrl, branch } = siteConfig;

  return (
    <div className={`flex-wrap items-center font-mono text-xs text-[var(--foreground-muted)] ${className}`}>
      <StarButton />
      <ForkButton repoUrl={githubRepoUrl} />
      <span className="inline-flex min-h-7 items-center gap-1 px-1.5 md:gap-1.5 md:px-2" title={`Branch: ${branch}`}>
        <svg aria-hidden="true" className="size-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
          <circle cx={4} cy={3.5} r={1.5} />
          <circle cx={4} cy={12.5} r={1.5} />
          <circle cx={12} cy={4.5} r={1.5} />
          <path d="M4 5v6m0-1h4a4 4 0 0 0 4-4" />
        </svg>
        <span>{branch}</span>
      </span>
    </div>
  );
}
