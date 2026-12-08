import { getFolderByName, getFolderByRoute, isContentPath } from "./fileTree";

export type ResolvedPath =
  | { type: "file"; contentPath: string }
  | { type: "directory"; folderName: string }
  | { type: "notFound" };

export function resolveUrlPath(pathSegments?: string[]): ResolvedPath {
  if (!pathSegments?.length) return { type: "file", contentPath: "about.md" };

  const [first] = pathSegments;
  const folder = pathSegments.length === 1 ? getFolderByRoute(first) : undefined;
  if (folder) return { type: "directory", folderName: folder.name };

  const path = pathSegments.join("/");
  const contentPath =
    path.toLowerCase() === "readme" ? "README.md"
    : pathSegments.length === 1 && !path.endsWith(".md") ? `${path}.md`
    : path;

  return isContentPath(contentPath) ? { type: "file", contentPath } : { type: "notFound" };
}

export function contentPathToHref(contentPath: string): string {
  if (contentPath === "about.md") return "/";
  if (contentPath === "README.md") return "/readme";
  return "/" + (contentPath.includes("/") ? contentPath : contentPath.replace(/\.md$/, ""));
}

export function folderToHref(folderName: string): string {
  return `/${getFolderByName(folderName)?.routeSegment ?? folderName}`;
}
