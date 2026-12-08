import { siteConfig } from "@/lib/siteConfig";
import HeaderSocialLinks from "./HeaderSocialLinks";
import MobileFilesButton from "./MobileFilesButton";
import RepoActions from "./RepoActions";
import ThemeToggle from "./ThemeToggle";

function Availability({ className }: { className: string }) {
  return (
    <span className={`items-center rounded-md border border-[var(--border-default)] bg-[var(--background)] text-[var(--foreground-muted)] ${className}`}>
      <span aria-hidden="true" className="availability-dot size-2 shrink-0 rounded-full bg-current text-green-600 [.dark_&]:text-green-400" />
      Open to opportunities
    </span>
  );
}

export default function RepoHeader() {
  const { owner, repo } = siteConfig;

  return (
    <header className="border-b border-[var(--border-default)] bg-[var(--sidebar-bg)] px-3 py-1.5 sm:px-4">
      <div className="flex min-h-[51px] items-center gap-x-1 md:grid md:min-h-0 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-x-2 md:gap-y-0.5">
        <MobileFilesButton />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs leading-5 font-medium text-[var(--foreground)] max-md:truncate min-[370px]:text-[13px] min-[430px]:text-sm md:wrap-anywhere md:text-[13px] md:leading-6 lg:text-lg" title={`${owner} / ${repo}`}>
            {owner} <span className="text-[var(--foreground-muted)]">/</span>{" "}{repo}
          </p>
          <RepoActions className="flex max-md:mt-1 max-md:flex-nowrap max-md:gap-x-3.5 max-md:text-[11px] max-md:whitespace-nowrap max-md:[&>*:is(button,span)]:min-h-6 max-md:[&>*:is(button,span)]:px-0 max-md:[&>*:is(button,span)>svg]:size-[13px] md:mt-0.5 md:-ml-2 md:gap-x-1" />
        </div>
        <div className="flex shrink-0 items-center md:col-start-3 md:row-start-1 md:min-w-0 md:justify-end md:gap-4 lg:gap-5">
          <Availability className="hidden gap-2 px-3 py-1.5 text-xs whitespace-nowrap md:inline-flex lg:text-sm" />
          <ThemeToggle />
        </div>
        <HeaderSocialLinks />
      </div>
    </header>
  );
}
