import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "./markdownComponents";

export default function MarkdownViewer({
  content,
  notFound = false,
}: {
  content?: string | null;
  notFound?: boolean;
}) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-6 py-6">
      <div className="mx-auto max-w-6xl">
        {notFound ? (
          <p className="font-sans text-[var(--foreground-muted)]">
            File not found.{" "}
            <Link
              href="/"
              className="text-[var(--accent)] underline hover:no-underline"
            >
              Back to home
            </Link>
          </p>
        ) : content?.trim() ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {content}
          </ReactMarkdown>
        ) : (
          <p className="font-sans text-[var(--foreground-muted)]">
            Select a file from the sidebar. Content will appear here.
          </p>
        )}
      </div>
    </div>
  );
}
