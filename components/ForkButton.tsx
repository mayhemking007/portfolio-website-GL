"use client";

import { useEffect, useRef, useState } from "react";
import RepoPopover from "./RepoPopover";
import CopyIcon from "./icons/CopyIcon";
import ForkIcon from "./icons/ForkIcon";

const actionClass = "rounded-md border border-[var(--repo-popover-border)] px-3 py-2 text-xs font-medium hover:bg-[var(--repo-popover-hover)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]";

export default function ForkButton({ repoUrl }: { repoUrl: string }) {
  const [feedback, setFeedback] = useState("");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const field = useRef<HTMLInputElement>(null);
  const sourceUrl = repoUrl.replace(/\.git$/, "");

  useEffect(() => () => clearTimeout(reset.current), []);

  async function copyUrl() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(repoUrl);
      setFeedback("Copied!");
    } catch {
      field.current?.focus();
      field.current?.select();
      setFeedback("Copy the selected URL.");
    }
    reset.current = setTimeout(() => setFeedback(""), 2200);
  }

  return (
    <RepoPopover
      label="Fork"
      title="Clone this portfolio"
      icon={<ForkIcon className="size-3.5 shrink-0" />}
      width={400}
      onActivate={() => {
        clearTimeout(reset.current);
        setFeedback("");
        return true;
      }}
    >
      {() => (
        <>
          <h2 className="text-base font-semibold tracking-tight">Clone this portfolio</h2>
          <p className="mt-1 text-sm leading-5 text-[color-mix(in_srgb,var(--foreground)_55%,var(--foreground-muted))]">Like the design? Feel free to explore the source code.</p>
          <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[var(--foreground-muted)]">
            <label className="font-mono font-semibold text-[var(--foreground)]" htmlFor="portfolio-clone-url">HTTPS</label>
            <span role="status">{feedback}</span>
          </div>
          <div className="mt-1.5 flex min-w-0 items-center rounded-md border border-[var(--repo-popover-border)] bg-[var(--repo-popover-inset)] focus-within:border-[var(--accent)]">
            <input
              ref={field}
              id="portfolio-clone-url"
              aria-label="HTTPS clone URL"
              type="text"
              readOnly
              value={repoUrl}
              title={repoUrl}
              onFocus={(event) => event.currentTarget.select()}
              className="min-w-0 flex-1 truncate bg-transparent px-2 py-2 font-mono text-xs outline-none focus:text-clip"
            />
            <button
              type="button"
              onClick={copyUrl}
              aria-label="Copy repository URL"
              title="Copy repository URL"
              className="mr-1 grid size-7 shrink-0 place-items-center rounded-sm text-[var(--foreground-muted)] hover:bg-[var(--repo-popover-hover)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
            >
              <CopyIcon className="size-3.5" />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>View source</a>
            <a href={`${sourceUrl}/fork`} target="_blank" rel="noopener noreferrer" className={actionClass}>Fork on GitHub</a>
          </div>
        </>
      )}
    </RepoPopover>
  );
}
