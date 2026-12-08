"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "portfolio-sidebar-width";
const DEFAULT_WIDTH = 272;
const MIN_WIDTH = 260;
const MAX_WIDTH = 400;
const MIN_CONTENT_WIDTH = 460;

function clampWidth(width: number, maxWidth = MAX_WIDTH) {
  return Math.min(maxWidth, Math.max(MIN_WIDTH, width));
}

function getViewportMaxWidth() {
  return clampWidth(document.documentElement.clientWidth - MIN_CONTENT_WIDTH);
}

function subscribeToResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getStoredWidth() {
  try {
    const width = Number.parseInt(localStorage.getItem(STORAGE_KEY) ?? "", 10);
    return Number.isNaN(width) ? DEFAULT_WIDTH : clampWidth(width);
  } catch {
    return DEFAULT_WIDTH;
  }
}

function subscribeToStorage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

function saveWidth(width: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(width));
  } catch {
    // Resizing still works when storage is unavailable.
  }
}

export default function ResizableSidebar({ children }: { children: React.ReactNode }) {
  const storedWidth = useSyncExternalStore(subscribeToStorage, getStoredWidth, () => DEFAULT_WIDTH);
  const maxWidth = useSyncExternalStore(subscribeToResize, getViewportMaxWidth, () => MAX_WIDTH);
  const [manualWidth, setManualWidth] = useState<number>();
  const [isDragging, setIsDragging] = useState(false);
  const width = clampWidth(manualWidth ?? storedWidth, maxWidth);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (event: MouseEvent) => {
      const nextWidth = clampWidth(event.clientX, maxWidth);
      setManualWidth(nextWidth);
      saveWidth(nextWidth);
    };
    const onUp = () => setIsDragging(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    const previousCursor = document.body.style.cursor;
    const previousSelection = document.body.style.userSelect;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.cursor = previousCursor;
      document.body.style.userSelect = previousSelection;
    };
  }, [isDragging, maxWidth]);

  return (
    <div className="sticky top-0 flex max-h-dvh flex-col" style={{ width }}>
      {children}
      <div
        role="separator"
        aria-label="Resize file explorer"
        aria-orientation="vertical"
        aria-valuenow={width}
        aria-valuemin={MIN_WIDTH}
        aria-valuemax={maxWidth}
        tabIndex={0}
        onMouseDown={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const nextWidth = clampWidth(width + (event.key === "ArrowLeft" ? -4 : 4), maxWidth);
          setManualWidth(nextWidth);
          saveWidth(nextWidth);
        }}
        className="absolute inset-y-0 -right-0.5 z-10 w-1 cursor-col-resize hover:bg-[var(--accent)]/40 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
      />
    </div>
  );
}
