"use client";

import Link from "next/link";
import { useId, useSyncExternalStore } from "react";
import { FILE_TREE, type FileTreeFile, type FileTreeFolder } from "@/lib/fileTree";
import { contentPathToHref, folderToHref } from "@/lib/pathUtils";
import FileTypeIcon from "./icons/FileTypeIcon";
import FolderIcon from "./icons/FolderIcon";

const focus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]";
const row = "flex h-10 min-w-0 items-center rounded-sm";
const hover = "hover:bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] hover:text-[var(--foreground)]";
const active = "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-semibold text-[var(--foreground)]";
const indicator = "relative before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-[var(--accent)]";

// The explorer can remount during navigation. Keep toggles for this page load.
const folderExpansion = new Map<string, boolean>();
const folderListeners = new Set<() => void>();

function subscribeToFolderExpansion(listener: () => void) {
  folderListeners.add(listener);
  return () => { folderListeners.delete(listener); };
}

type FileTreeProps = {
  currentPath?: string;
  currentDirectory?: string;
  onNavigate?: () => void;
};

function FileRow({ file, currentPath, onNavigate, nested = false }: FileTreeProps & { file: FileTreeFile; nested?: boolean }) {
  const selected = currentPath === file.contentPath;

  return (
    <li>
      <Link
        href={contentPathToHref(file.contentPath)}
        onClick={onNavigate}
        aria-current={selected ? "page" : undefined}
        className={`${row} gap-2.5 ${focus} ${hover} ${nested ? "pl-2" : "pl-7"} pr-2 ${selected ? `${active} ${indicator}` : ""}`}
      >
        <FileTypeIcon name={file.name} />
        <span title={file.name} className="min-w-0 leading-4 max-lg:truncate lg:break-all">{file.name}</span>
      </Link>
    </li>
  );
}

function FolderRow({ folder, currentPath, currentDirectory, onNavigate }: FileTreeProps & { folder: FileTreeFolder }) {
  const listId = useId();
  const defaultExpanded = folder.name === "projects";
  const expanded = useSyncExternalStore(
    subscribeToFolderExpansion,
    () => folderExpansion.get(folder.name) ?? defaultExpanded,
    () => defaultExpanded,
  );

  const selected = currentDirectory === folder.name;
  return (
    <li className="mt-1">
      <div className={`${row} ${selected ? `${active} ${indicator}` : ""}`}>
        <button
          type="button"
          aria-label={`${expanded ? "Collapse" : "Expand"} ${folder.name}`}
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => {
            folderExpansion.set(folder.name, !expanded);
            folderListeners.forEach((listener) => listener());
          }}
          className={`grid h-10 w-7 shrink-0 place-items-center rounded-sm text-[var(--foreground-muted)] ${focus} ${hover}`}
        >
          <svg aria-hidden="true" className="size-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d={expanded ? "m2.5 4.25 3.5 3.5 3.5-3.5" : "m4.25 2.5 3.5 3.5-3.5 3.5"} />
          </svg>
        </button>
        <Link
          href={folderToHref(folder.name)}
          onClick={onNavigate}
          aria-current={selected ? "page" : undefined}
          className={`${row} gap-2.5 ${focus} ${hover} flex-1 pr-2`}
        >
          <FolderIcon open={expanded} className="size-[18px] shrink-0 text-[var(--foreground-muted)]" />
          <span>{folder.name}/</span>
        </Link>
      </div>
      <ul id={listId} hidden={!expanded} className="ml-7 mt-1 space-y-1 border-l border-[var(--border-default)] pl-1">
        {folder.children.map((file) => (
          <FileRow key={file.contentPath} file={file} nested currentPath={currentPath} onNavigate={onNavigate} />
        ))}
      </ul>
    </li>
  );
}

export default function FileTree(props: FileTreeProps) {
  return (
    <nav className="min-h-0 w-full overflow-y-auto overscroll-y-contain px-3 pb-4 pt-2 md:pt-6" aria-label="Repository file tree">
      <ul className="grid gap-1 font-mono text-sm text-[color-mix(in_srgb,var(--foreground)_25%,var(--foreground-muted))] [&>li:last-child]:mt-1">
        {FILE_TREE.map((item) => item.type === "file" ? (
          <FileRow key={item.contentPath} file={item} {...props} />
        ) : (
          <FolderRow key={item.name} folder={item} {...props} />
        ))}
      </ul>
    </nav>
  );
}
