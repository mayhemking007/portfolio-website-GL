"use client";

import { useTheme } from "next-themes";
import dynamic from "next/dynamic";

const GitHubCalendar = dynamic(
  () =>
    import("react-github-calendar").then((module) => module.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex min-h-36 items-center text-sm"
        role="status"
      >
        Loading GitHub activity…
      </div>
    ),
  }
);

const contributionTheme = {
  light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

export default function GitHubActivityCalendar() {
  const { resolvedTheme } = useTheme();
  const colorScheme = resolvedTheme === "light" ? "light" : "dark";

  return (
    <section aria-labelledby="github-activity-heading" className="min-w-0">
      <h2
        id="github-activity-heading"
        className="mb-4 text-xl font-semibold tracking-tight"
      >
        GitHub Activity
      </h2>
      <div className="max-w-full overflow-x-auto rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)] p-3 text-[var(--foreground-muted)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:p-4"
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution calendar"
      >
        <GitHubCalendar
          username="mayhemking007"
          blockSize={12}
          blockMargin={4}
          colorScheme={colorScheme}
          errorMessage="GitHub activity is temporarily unavailable."
          fontSize={12}
          theme={contributionTheme}
        />
      </div>
    </section>
  );
}
