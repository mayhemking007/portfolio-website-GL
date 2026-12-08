import { siteConfig } from "@/lib/siteConfig";
import DownloadIcon from "./icons/DownloadIcon";
import GitHubIcon from "./icons/GitHubIcon";
import LinkedInIcon from "./icons/LinkedInIcon";

const action = "inline-flex h-8 shrink-0 items-center justify-center rounded-md text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]";
const hover = "hover:bg-[color-mix(in_srgb,var(--foreground)_9%,transparent)]";

export default function HeaderSocialLinks({ drawer = false }: { drawer?: boolean }) {
  const { linkedInUrl, githubUrl, xUrl, resumeUrl } = siteConfig;
  const socialAction = `${action} ${hover} ${drawer ? "size-10 justify-self-center" : "w-8"}`;

  return (
    <nav className={drawer ? "grid grid-cols-4 items-center gap-1" : "hidden items-center gap-2.5 md:col-start-2 md:row-start-1 md:flex md:justify-self-center"} aria-label="Social links and résumé">
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={socialAction}
        aria-label="GitHub"
        title="GitHub"
      >
        <GitHubIcon className="size-5" />
      </a>
      <a
        href={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={socialAction}
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <LinkedInIcon className="size-5" />
      </a>
      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={socialAction}
        aria-label="X"
        title="X"
      >
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.4l7.3-8.4L2 2h6.5l4.5 6.8L18.9 2ZM17.8 20h1.7L7.6 3.9H5.8L17.8 20Z" />
        </svg>
      </a>
      {!drawer && <span aria-hidden="true" className="h-5 w-px bg-[var(--border-default)]" />}
      <a
        href={resumeUrl}
        download="resume.pdf"
        className={drawer ? socialAction : `${action} gap-1.5 border border-[var(--border-default)] bg-[var(--repo-popover-surface)] px-2.5 text-xs font-medium hover:bg-[var(--repo-popover-hover)]`}
        aria-label="Download resume"
        title="Download resume"
      >
        <DownloadIcon className={drawer ? "size-5" : "size-4"} />
        {!drawer && "Resume"}
      </a>
    </nav>
  );
}
