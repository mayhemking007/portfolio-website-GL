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
        className="h-[148px] min-w-[740px] animate-pulse rounded bg-[var(--background)]"
        aria-label="Loading GitHub activity"
      />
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
    <section aria-labelledby="github-activity-heading" className="mt-6">
      <h2
        id="github-activity-heading"
        className="mb-3 font-sans text-xl font-semibold text-[var(--foreground)]"
      >
        📊 GitHub Activity
      </h2>
      <div className="overflow-x-auto rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)] p-4 text-[var(--foreground-muted)]">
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
