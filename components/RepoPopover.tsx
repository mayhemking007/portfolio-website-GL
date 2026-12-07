"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type RepoPopoverProps = {
  label: string;
  icon: ReactNode;
  title: string;
  width: number;
  onActivate?: () => boolean;
  children: (id: string) => ReactNode;
};

export default function RepoPopover({ label, icon, title, width, onActivate, children }: RepoPopoverProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reposition = () => {
      if (trigger.current && panel.current?.matches(":popover-open")) {
        positionPanel(trigger.current, panel.current, width);
      }
    };
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, { passive: true });
    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition);
    };
  }, [width]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        popoverTarget={id}
        onClick={(event) => {
          if (onActivate?.() === false) {
            event.preventDefault();
          } else if (panel.current) {
            positionPanel(event.currentTarget, panel.current, width);
          }
        }}
        className="inline-flex min-h-7 items-center gap-1 rounded-md px-1.5 hover:bg-[var(--background)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] md:gap-1.5 md:px-2"
      >
        {icon}
        {label}
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="dialog"
        aria-label={title}
        tabIndex={-1}
        onToggle={(event) => {
          if (event.currentTarget.matches(":popover-open")) event.currentTarget.focus();
        }}
        className="repo-action-popover fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0 font-sans text-sm text-[var(--foreground)] focus:outline-none"
      >
        <div className="max-h-[inherit] overflow-y-auto rounded-lg border border-[var(--repo-popover-border)] bg-[var(--repo-popover-surface)] p-4 shadow-[var(--repo-popover-shadow)]">
          {children(id)}
        </div>
      </div>
    </>
  );
}

function positionPanel(button: HTMLButtonElement, panel: HTMLDivElement, preferredWidth: number) {
  const margin = 12;
  const { clientWidth, clientHeight } = document.documentElement;
  const anchor = button.getBoundingClientRect();
  const width = Math.min(preferredWidth, clientWidth - margin * 2);
  const left = Math.max(margin, Math.min(anchor.left, clientWidth - margin - width));
  const top = Math.max(margin, Math.min(anchor.bottom + 9, clientHeight - margin));
  if (panel.matches(":popover-open") && anchor.bottom <= 0) {
    panel.hidePopover();
    return;
  }
  Object.assign(panel.style, {
    width: `${width}px`,
    left: `${left}px`,
    top: `${top}px`,
    maxHeight: `${clientHeight - top - margin}px`,
  });
  const arrow = Math.max(margin, Math.min(anchor.left + anchor.width / 2 - left, width - margin));
  panel.style.setProperty("--repo-popover-arrow", `${arrow}px`);
}
