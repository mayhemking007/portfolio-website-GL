export type FileTreeFile = { type: "file"; name: string; contentPath: string };
export type FileTreeFolder = { type: "folder"; name: string; routeSegment?: string; children: readonly FileTreeFile[] };

type FileTreeNode = FileTreeFile | FileTreeFolder;

export const FILE_TREE: readonly FileTreeNode[] = [
  { type: "file", name: "about.html", contentPath: "about.md" },
  { type: "file", name: "experience.rb", contentPath: "experience.md" },
  { type: "file", name: "skills.cpp", contentPath: "skills.md" },
  { type: "file", name: "open-source.yml", contentPath: "projects/open-source.md" },
  {
    type: "folder",
    name: "projects",
    children: [
      { type: "file", name: "memo-grafter.ts", contentPath: "projects/memo-grafter.md" },
      { type: "file", name: "searchify.ts", contentPath: "projects/searchify.md" },
      { type: "file", name: "ai-customer-support.ts", contentPath: "projects/ai-customer-support.md" },
      { type: "file", name: "team-track.ts", contentPath: "projects/team-track.md" },
    ],
  },
  {
    type: "folder",
    name: "writing",
    routeSegment: "writings",
    children: [
      { type: "file", name: "tech-articles.md", contentPath: "writings/tech-articles.md" },
      { type: "file", name: "scribbles.md", contentPath: "writings/scribbles.md" },
    ],
  },
  { type: "file", name: "bookshelf.json", contentPath: "reading.md" },
];

const fileLabels = new Map(
  FILE_TREE.flatMap<readonly [string, readonly string[]]>((node) =>
    node.type === "file"
      ? [[node.contentPath, [node.name]] as const]
      : node.children.map((child) => [child.contentPath, [node.name, child.name]] as const),
  ),
);

const contentPaths = new Set([...fileLabels.keys(), "contact.md", "README.md", "LICENSE.md"]);

export function isContentPath(path: string): boolean {
  return contentPaths.has(path);
}

export function getBreadcrumbPath(contentPath: string): readonly string[] {
  return fileLabels.get(contentPath) ?? contentPath.split("/");
}

export function getFolderByName(name: string): FileTreeFolder | undefined {
  return FILE_TREE.find((node): node is FileTreeFolder => node.type === "folder" && node.name === name);
}

export function getFolderByRoute(segment: string): FileTreeFolder | undefined {
  return FILE_TREE.find((node): node is FileTreeFolder => node.type === "folder" && (node.routeSegment ?? node.name) === segment);
}
