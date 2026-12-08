"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import FileTree from "./FileTree";
import HeaderSocialLinks from "./HeaderSocialLinks";
import ResizableSidebar from "./ResizableSidebar";

type SidebarProps = { currentPath?: string; currentDirectory?: string };

function MobileSidebar({ currentPath, currentDirectory }: SidebarProps) {
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = drawer.current;
    if (!dialog) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches && dialog.open) dialog.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
      <dialog
        ref={drawer}
        id="sidebar-drawer"
        aria-labelledby="sidebar-drawer-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[87vw] max-w-[320px] overflow-hidden border-r border-[var(--border-default)] bg-[var(--sidebar-bg)] p-0 text-[var(--foreground)] backdrop:bg-black/50 md:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 items-center justify-between px-4 pt-3">
            <h2 id="sidebar-drawer-heading" className="font-mono text-sm font-semibold">Files</h2>
            <button
              autoFocus
              type="button"
              onClick={() => drawer.current?.close()}
              aria-label="Close file tree"
              className="grid size-10 place-items-center rounded-sm text-[var(--foreground-muted)] hover:bg-[var(--background)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <svg aria-hidden="true" className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
                <path d="m4 4 8 8m0-8-8 8" />
              </svg>
            </button>
          </div>
          <FileTree currentPath={currentPath} currentDirectory={currentDirectory} onNavigate={() => drawer.current?.close()} />
          <div className="mt-auto shrink-0 border-t border-[var(--border-default)] px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
            <HeaderSocialLinks drawer />
          </div>
        </div>
      </dialog>
  );
}

export default function AppShell({
  currentPath,
  currentDirectory,
  children,
}: SidebarProps & { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col md:flex-row">
      <MobileSidebar key={pathname} currentPath={currentPath} currentDirectory={currentDirectory} />
      <aside className="hidden shrink-0 border-r border-[var(--border-default)] bg-[var(--sidebar-bg)] md:block" aria-label="File explorer">
        <ResizableSidebar>
          <FileTree currentPath={currentPath} currentDirectory={currentDirectory} />
        </ResizableSidebar>
      </aside>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
