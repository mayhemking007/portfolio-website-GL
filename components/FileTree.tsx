"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { FILE_TREE, type FileTreeFile, type FileTreeFolder } from "@/lib/fileTree";
import { contentPathToHref, folderToHref } from "@/lib/pathUtils";
import FileTypeIcon from "./icons/FileTypeIcon";
import FolderIcon from "./icons/FolderIcon";

const focus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent)]";
const row = "flex h-8 min-w-0 items-center gap-2 rounded-sm";
const hover = "hover:bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] hover:text-[var(--foreground)]";
const active = "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] font-semibold text-[var(--foreground)]";
const indicator = "relative before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-[var(--accent)]";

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
        className={`${row} ${focus} ${hover} ${nested ? "pl-2" : "pl-7"} pr-2 ${selected ? `${active} ${indicator}` : ""}`}
      >
        <FileTypeIcon name={file.name} />
        <span className="min-w-0 break-all leading-4">{file.name}</span>
      </Link>
    </li>
  );
}

function FolderRow({ folder, currentPath, currentDirectory, onNavigate }: FileTreeProps & { folder: FileTreeFolder }) {
  const listId = useId();
  const activeChild = folder.children.find((child) => child.contentPath === currentPath)?.contentPath;
  const [previousChild, setPreviousChild] = useState(activeChild);
  const [expanded, setExpanded] = useState(true);
  if (previousChild !== activeChild) {
    setPreviousChild(activeChild);
    if (activeChild) setExpanded(true);
  }

  const selected = currentDirectory === folder.name;
  return (
    <li>
      <div className={`${row} gap-0 ${selected ? `${active} ${indicator}` : ""}`}>
        <button
          type="button"
          aria-label={`${expanded ? "Collapse" : "Expand"} ${folder.name}`}
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded(!expanded)}
          className={`grid h-8 w-7 shrink-0 place-items-center rounded-sm text-[var(--foreground-muted)] ${focus} ${hover}`}
        >
          <svg aria-hidden="true" className="size-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d={expanded ? "m2.5 4.25 3.5 3.5 3.5-3.5" : "m4.25 2.5 3.5 3.5-3.5 3.5"} />
          </svg>
        </button>
        <Link
          href={folderToHref(folder.name)}
          onClick={onNavigate}
          aria-current={selected ? "page" : undefined}
          className={`${row} ${focus} ${hover} flex-1 pr-2`}
        >
          <FolderIcon open={expanded} className="size-4 shrink-0 text-[var(--foreground-muted)]" />
          <span>{folder.name}/</span>
        </Link>
      </div>
      <ul id={listId} hidden={!expanded} className="ml-7 border-l border-[var(--border-default)] pl-1">
        {folder.children.map((file) => (
          <FileRow key={file.contentPath} file={file} nested currentPath={currentPath} onNavigate={onNavigate} />
        ))}
      </ul>
    </li>
  );
}

export default function FileTree(props: FileTreeProps) {
  return (
    <nav className="min-h-0 w-full overflow-y-auto px-2 py-2.5" aria-label="Repository file tree">
      <ul className="font-mono text-[13px] text-[var(--foreground-muted)]">
        {FILE_TREE.map((item) => item.type === "file" ? (
          <FileRow key={item.contentPath} file={item} {...props} />
        ) : (
          <FolderRow key={item.name} folder={item} {...props} />
        ))}
      </ul>
    </nav>
  );
}
