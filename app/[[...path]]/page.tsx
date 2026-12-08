import { permanentRedirect } from "next/navigation";
import AboutView from "@/components/AboutView";
import AppShell from "@/components/AppShell";
import BookshelfView from "@/components/BookshelfView";
import Breadcrumb from "@/components/Breadcrumb";
import DirectoryView from "@/components/DirectoryView";
import ExperienceView from "@/components/ExperienceView";
import MarkdownViewer from "@/components/MarkdownViewer";
import OpenSourceView from "@/components/OpenSourceView";
import ProjectView from "@/components/ProjectView";
import SkillsView from "@/components/SkillsView";
import TechnicalWritingView from "@/components/TechnicalWritingView";
import { getContent } from "@/lib/content";
import { getBreadcrumbPath } from "@/lib/fileTree";
import { resolveUrlPath } from "@/lib/pathUtils";
import { getProject } from "@/lib/projectData";
import { scribblesHref } from "@/lib/scribbles";

export default async function PathPage({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const { path: pathSegments } = await params;
  if (pathSegments?.join("/") === "writings/short-stories.md") permanentRedirect(scribblesHref);
  const resolved = resolveUrlPath(pathSegments);

  if (resolved.type === "notFound") {
    return (
      <AppShell>
        <Breadcrumb pathSegments={["File not found"]} />
        <MarkdownViewer content={null} notFound />
      </AppShell>
    );
  }

  const isDirectory = resolved.type === "directory";
  const isAboutPage = resolved.type === "file" && resolved.contentPath === "about.md";
  const isExperiencePage = resolved.type === "file" && resolved.contentPath === "experience.md";
  const isSkillsPage = resolved.type === "file" && resolved.contentPath === "skills.md";
  const isOpenSourcePage = resolved.type === "file" && resolved.contentPath === "projects/open-source.md";
  const isBookshelfPage = resolved.type === "file" && resolved.contentPath === "reading.md";
  const isTechnicalWritingPage = resolved.type === "file" && resolved.contentPath === "writings/tech-articles.md";
  const project = resolved.type === "file" ? getProject(resolved.contentPath) : undefined;
  const content =
    resolved.type === "file" && !isAboutPage && !isExperiencePage && !isSkillsPage && !isOpenSourcePage && !isBookshelfPage && !isTechnicalWritingPage && !project
      ? await getContent(resolved.contentPath)
      : null;

  return (
    <AppShell
      currentPath={resolved.type === "file" ? resolved.contentPath : undefined}
      currentDirectory={resolved.type === "directory" ? resolved.folderName : undefined}
    >
      <Breadcrumb
        pathSegments={
          isDirectory
            ? [resolved.folderName]
            : getBreadcrumbPath(resolved.contentPath)
        }
      />
      {isDirectory ? (
        <DirectoryView folderName={resolved.folderName} />
      ) : isAboutPage ? (
        <AboutView />
      ) : isExperiencePage ? (
        <ExperienceView />
      ) : isSkillsPage ? (
        <SkillsView />
      ) : isOpenSourcePage ? (
        <OpenSourceView />
      ) : isBookshelfPage ? (
        <BookshelfView />
      ) : isTechnicalWritingPage ? (
        <TechnicalWritingView />
      ) : project ? (
        <ProjectView project={project} />
      ) : (
        <MarkdownViewer
          content={content}
          notFound={content === null}
        />
      )}
    </AppShell>
  );
}
