"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import FilesIcon from "./icons/FilesIcon";
import FileTree from "./FileTree";
import ResizableSidebar from "./ResizableSidebar";

type SidebarProps = { currentPath?: string; currentDirectory?: string };

function MobileSidebar({ currentPath, currentDirectory }: SidebarProps) {
  const drawer = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = drawer.current;
    if (!dialog) return;
    if (!open) {
      dialog.close();
      return;
    }

    const desktop = window.matchMedia("(min-width: 48rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.close();
    };
    dialog.showModal();
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <div className="border-b border-[var(--border-default)] bg-[var(--sidebar-bg)] px-4 py-2 md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-sm font-mono text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        aria-expanded={open}
        aria-controls="sidebar-drawer"
        aria-label="Open file tree"
      >
        <FilesIcon className="shrink-0" />
        Files
      </button>
      <dialog
        ref={drawer}
        id="sidebar-drawer"
        aria-label="File tree"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[272px] max-w-[85vw] overflow-hidden border-r border-[var(--border-default)] bg-[var(--sidebar-bg)] p-0 text-[var(--foreground)] backdrop:bg-black/50"
      >
        <div className="flex h-full flex-col">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close file tree"
            className="mr-2 mt-2 grid size-8 shrink-0 place-items-center self-end rounded-sm text-[var(--foreground-muted)] hover:bg-[var(--background)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <svg aria-hidden="true" className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
              <path d="m4 4 8 8m0-8-8 8" />
            </svg>
          </button>
          <FileTree currentPath={currentPath} currentDirectory={currentDirectory} onNavigate={() => setOpen(false)} />
        </div>
      </dialog>
    </div>
  );
}

export default function AppShell({
  currentPath,
  currentDirectory,
  children,
}: SidebarProps & { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-0 flex-1 flex-col md:flex-row">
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
