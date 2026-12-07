"use client";

import React, { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

type ImgProps = React.ImgHTMLAttributes<HTMLImageElement>;

const THEME_STORAGE_KEY = "portfolio-theme";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function readStoredTheme(): "light" | "dark" {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function getThemedSrc(src?: string, theme?: "light" | "dark"): string | undefined {
  if (!src) return src;

  if (!src.includes("github-readme-activity-graph.vercel.app")) {
    return src;
  }

  try {
    const url = new URL(src);
    url.searchParams.set("theme", theme === "light" ? "github-light" : "github-dark");
    return url.toString();
  } catch {
    return src;
  }
}

export default function ThemedMarkdownImage(props: ImgProps) {
  const { resolvedTheme } = useTheme();
  const { src, alt, className, ...rest } = props;

  const clientTheme = useSyncExternalStore(subscribeToTheme, readStoredTheme, () => null);

  const effectiveTheme =
    resolvedTheme === "light" || resolvedTheme === "dark"
      ? resolvedTheme
      : clientTheme ?? "dark";

  const themedSrc = getThemedSrc(
    typeof src === "string" ? src : undefined,
    effectiveTheme
  );

  // Don't render the activity graph img until we have client theme, so we never show wrong theme on reload.
  const isActivityGraph = typeof src === "string" && src.includes("github-readme-activity-graph.vercel.app");
  if (isActivityGraph && clientTheme === null) {
    return (
      <span
        className="block min-h-[200px] w-full animate-pulse rounded border border-[var(--border-default)] bg-[var(--sidebar-bg)]"
        aria-hidden
      />
    );
  }

  const isProjectPhoto = typeof src === "string" && src.startsWith("/photos/");
  const isProjectLogo =
    typeof src === "string" &&
    src.startsWith("/photos/") &&
    /(?:^|[-_])logo\.(?:png|jpe?g|webp|svg)$/i.test(src);
  const imageClassName = isProjectLogo
    ? [
        "mx-auto my-6 block w-full max-w-64 rounded-2xl border border-[var(--border-default)] bg-[#050b0f] object-contain shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")
    : isProjectPhoto
    ? [
        "my-4 block w-full max-w-3xl rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)] object-contain shadow-sm",
        className,
      ]
        .filter(Boolean)
        .join(" ")
    : className;

  return <img src={themedSrc} alt={alt} className={imageClassName} {...rest} />;
}
