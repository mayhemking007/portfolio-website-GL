"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import RepoPopover from "./RepoPopover";
import StarIcon from "./icons/StarIcon";

const storageKey = "portfolio-starred";
const changeEvent = "portfolio-star-changed";
const actionClass = "rounded-md border border-[var(--repo-popover-border)] px-3 py-2 text-xs font-medium hover:bg-[var(--repo-popover-hover)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]";

type Step = "confirm" | "misclick" | "changed-mind";

let sessionOverride: boolean | undefined;

function readStar() {
  try {
    return sessionOverride ?? localStorage.getItem(storageKey) === "true";
  } catch {
    return sessionOverride ?? false;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function saveStar(starred: boolean) {
  try {
    localStorage.setItem(storageKey, String(starred));
    sessionOverride = undefined;
  } catch {
    sessionOverride = starred;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export default function StarButton() {
  const starred = useSyncExternalStore(subscribe, readStar, () => false);
  const [step, setStep] = useState<Step>("confirm");
  const message = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step !== "confirm") message.current?.focus();
  }, [step]);

  return (
    <RepoPopover
      label={starred ? "Starred" : "Star"}
      title="Star options"
      icon={<StarIcon className="size-3.5 shrink-0" starred={starred} outline={!starred} />}
      width={320}
      onActivate={() => {
        if (!starred) {
          saveStar(true);
          return false;
        }
        setStep("confirm");
        return true;
      }}
    >
      {(id) => (
        <>
          <h2 ref={message} tabIndex={-1} className="text-base font-semibold tracking-tight focus:outline-none">
            {step === "confirm" ? "You already starred this repo ⭐" : step === "misclick" ? "All good 😄" : "That's fair."}
          </h2>
          <p className="mt-1 text-sm leading-5 text-[color-mix(in_srgb,var(--foreground)_55%,var(--foreground-muted))]">
            {step === "confirm"
              ? "Are you sure you want to revert this commit?"
              : step === "misclick"
                ? "Star safely stored."
                : "But the star has already been merged into main 👀"}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {step === "confirm" ? (
              <>
                <button type="button" onClick={() => setStep("misclick")} className={actionClass}>Oops, misclick</button>
                <button type="button" onClick={() => setStep("changed-mind")} className={actionClass}>I changed my mind</button>
              </>
            ) : (
              <button type="button" popoverTarget={id} popoverTargetAction="hide" className={actionClass}>Done</button>
            )}
            {step === "changed-mind" && (
              <button
                type="button"
                popoverTarget={id}
                popoverTargetAction="hide"
                onClick={() => saveStar(false)}
                className="rounded-sm px-1 py-1.5 text-xs text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                Revert anyway
              </button>
            )}
          </div>
        </>
      )}
    </RepoPopover>
  );
}
