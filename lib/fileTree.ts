export type FileTreeNode =
  | { type: "file"; name: string }
  | {
      type: "folder";
      name: string;
      children: Array<{ type: "file"; name: string }>;
    };

export const FILE_TREE: FileTreeNode[] = [
  { type: "file", name: "about.md" },
  { type: "file", name: "skills.md" },
  { type: "file", name: "experience.md" },
  { type: "file", name: "contact.md" },
  {
    type: "folder",
    name: "projects",
    children: [
      {type : "file", name : "memo-grafter.md"},
      {type : "file", name : "searchify.md"},
      { type: "file", name: "ai-customer-support.md" },
      { type: "file", name: "team-track.md" },
      { type: "file", name: "open-source.md" }
    ],
  },
  { type: "file", name: "README.md" },
  { type: "file", name: "LICENSE.md" }
];

/** All valid content paths for validation and links. */
export const CONTENT_PATHS: string[] = [
  "README.md",
  "about.md",
  "skills.md",
  "experience.md",
  "LICENSE.md",
  "contact.md",
  "projects/memo-grafter.md",
  "projects/ai-customer-support.md",
  "projects/team-track.md",
  "projects/searchify.md",
  "projects/open-source.md"
];

export function isContentPath(path: string): boolean {
  const normalized = path.replace(/^\/+/, "").trim();
  return CONTENT_PATHS.includes(normalized);
}

/** Folder names from FILE_TREE (for directory views). */
export const FOLDER_NAMES: string[] = FILE_TREE.filter(
  (n): n is Extract<typeof n, { type: "folder" }> => n.type === "folder"
).map((n) => n.name);

export function getFolderByName(
  name: string
): { name: string; children: Array<{ type: "file"; name: string }> } | null {
  const folder = FILE_TREE.find(
    (n): n is Extract<typeof n, { type: "folder" }> =>
      n.type === "folder" && n.name === name
  );
  return folder ?? null;
}
