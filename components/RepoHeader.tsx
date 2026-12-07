import { siteConfig } from "@/lib/siteConfig";
import ForkButton from "./ForkButton";
import HeaderSocialLinks from "./HeaderSocialLinks";
import StarButton from "./StarButton";
import ThemeToggle from "./ThemeToggle";

export default function RepoHeader() {
  const { owner, repo, githubRepoUrl, branch } = siteConfig;

  return (
    <header className="border-b border-[var(--border-default)] bg-[var(--sidebar-bg)] px-3 py-2 sm:px-4 md:py-1.5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-0.5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="contents md:block md:min-w-0">
          <p className="col-span-2 break-words font-mono text-[15px] leading-6 font-medium text-[var(--foreground)] md:max-lg:text-[13px] lg:text-lg">
            {owner} <span className="text-[var(--foreground-muted)]">/</span>{" "}{repo}
          </p>
          <div className="-ml-1.5 flex flex-wrap items-center font-mono text-xs text-[var(--foreground-muted)] md:mt-0.5 md:-ml-2 md:gap-x-1">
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
        </div>
        <HeaderSocialLinks />
        <div className="col-start-2 row-start-2 flex min-w-0 items-center justify-end gap-3 md:col-start-auto md:row-start-auto md:gap-4 lg:gap-5">
          <span className="inline-flex items-center gap-2 rounded-md border border-[var(--border-default)] bg-[var(--background)] px-2 py-1.5 text-[11px] whitespace-nowrap text-[var(--foreground-muted)] sm:px-3 sm:text-xs lg:text-sm">
            <span aria-hidden="true" className="availability-dot size-2 shrink-0 rounded-full bg-current text-green-600 [.dark_&]:text-green-400" />
            Open to opportunities
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
