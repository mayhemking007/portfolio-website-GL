"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

function subscribe() {
  return () => {};
}

function applyThemeToDocument(theme: string) {
  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(theme);
}

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  useEffect(() => {
    if (resolvedTheme) applyThemeToDocument(resolvedTheme);
  }, [resolvedTheme]);

  const isDark = !mounted || resolvedTheme !== "light";
  const next = isDark ? "light" : "dark";
  const label = `Switch to ${next} mode`;

  return (
    <button
      type="button"
      onClick={() => {
        setTheme(next);
        applyThemeToDocument(next);
      }}
      className="grid h-8 w-7 shrink-0 place-items-center rounded-md text-[var(--foreground-muted)] hover:bg-[var(--background)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:w-8"
      aria-label={label}
      title={label}
    >
      <svg aria-hidden="true" className="size-5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round">
        {isDark ? (
          <>
            <circle cx={8} cy={8} r={3} />
            <path d="M8 1.5v1m0 11v1M1.5 8h1m11 0h1M3.4 3.4l.7.7m7.8 7.8.7.7m0-9.2-.7.7m-7.8 7.8-.7.7" />
          </>
        ) : (
          <path d="M14 9.3A6.2 6.2 0 0 1 6.7 2 6.1 6.1 0 1 0 14 9.3Z" />
        )}
      </svg>
    </button>
  );
}
