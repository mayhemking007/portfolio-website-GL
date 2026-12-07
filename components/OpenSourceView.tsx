import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  MAINTAINED_PROJECTS,
  OPEN_SOURCE_REPOSITORIES,
  type MaintainedProject,
  type OpenSourceRepository,
  type PullRequest,
} from "@/lib/openSourceData";
import { contentPathToHref } from "@/lib/pathUtils";
import { siteConfig } from "@/lib/siteConfig";
import GitHubIcon from "./icons/GitHubIcon";
import StarIcon from "./icons/StarIcon";

const surface = "rounded-lg border border-[var(--border-default)] bg-[var(--sidebar-bg)]";
const muted = "text-[var(--foreground-muted)]";
const readable = "text-[color-mix(in_srgb,var(--foreground)_75%,var(--foreground-muted))]";
const sectionHeading = "text-xl font-semibold tracking-tight";
const linkStyle = "rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";
const statusLabel = { merged: "Merged", open: "Open", closed: "Closed" };
const mergePath = "M2 3.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Zm0 9a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Zm9-3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM3.5 5v6m0-6v1a3.5 3.5 0 0 0 3.5 3.5h4";
const pullRequestPath = "M2 3.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Zm0 9a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Zm9 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0ZM3.5 5v6m9 0V7a3.5 3.5 0 0 0-3.5-3.5H8m2-2-2 2 2 2";

function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkStyle} ${className}`}
    >
      {children}{" "}
      <svg aria-hidden="true" className={`inline size-3 align-[-0.05em] ${muted}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 11 11 5M5 5h6v6" />
      </svg>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function MaintainerCard({ project }: { project: MaintainedProject }) {
  return (
    <article className={`${surface} grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 px-3 py-3 sm:px-4`}>
      <Image
        src={project.logo}
        alt=""
        width={40}
        height={40}
        className="size-10 rounded-md border border-[var(--border-default)] bg-[var(--background)] object-contain"
      />
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
          <p className={`text-xs ${muted}`}>{project.role}</p>
        </div>
        <ul aria-label="Repository metadata" className={`mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs leading-5 ${muted}`}>
          <li className="inline-flex items-center gap-1 whitespace-nowrap">
            <StarIcon className="size-3" />
            {project.stars} stars
          </li>
          <li className="inline-flex items-center gap-1 whitespace-nowrap">
            <svg aria-hidden="true" className="size-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round">
              <circle cx={8} cy={8} r={3} />
              <path d="M1 8h4m6 0h4" />
            </svg>
            {project.commits} commits
          </li>
          <li className="inline-flex items-center gap-1 whitespace-nowrap">
            <svg aria-hidden="true" className="size-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 2h5l7 7-5 5-7-7V2Zm3 3h.01" />
            </svg>
            <span><span className="sr-only">Latest release </span>{project.releaseVersion}</span>
          </li>
          <li className="inline-flex items-center gap-1 whitespace-nowrap">
            <span aria-hidden="true" className="size-2 rounded-full bg-blue-600 [.dark_&]:bg-blue-400" />
            <span><span className="sr-only">Primary language </span>{project.language}</span>
          </li>
        </ul>
        <p className={`mt-1 text-sm leading-6 ${readable}`}>{project.description}</p>
        <p className={`text-sm leading-6 ${readable}`}>{project.responsibilities}</p>
        <nav aria-label={`${project.name} links`} className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <ExternalLink href={project.repositoryUrl} className={`hover:text-[var(--foreground)] ${muted}`}>GitHub Repository</ExternalLink>
          <ExternalLink href={project.websiteUrl} className={`hover:text-[var(--foreground)] ${muted}`}>Website</ExternalLink>
          <Link href={contentPathToHref(project.contentPath)} className={`${linkStyle} text-[var(--accent)]`}>
            View Project <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}

function PullRequestRow({ request }: { request: PullRequest }) {
  const merged = request.status === "merged";
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 px-3 py-3 sm:px-4">
      <svg aria-hidden="true" className={`mt-1 size-4 ${merged ? "text-purple-700 [.dark_&]:text-purple-400" : muted}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round">
        <path d={merged ? mergePath : pullRequestPath} />
      </svg>
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h4 className="min-w-0 text-sm font-semibold">
            <ExternalLink href={request.url} className="text-[var(--accent)]">{request.title}</ExternalLink>
          </h4>
          <span className={`whitespace-nowrap text-xs ${muted}`}>#{request.number} · {statusLabel[request.status]}</span>
        </div>
        <p className={`mt-1 max-w-[90ch] text-sm leading-6 ${readable}`}>
          {typeof request.description === "string" ? request.description : request.description.map((part) =>
            typeof part === "string" ? part : <code key={part.code} className="font-mono text-[0.9em]">{part.code}</code>,
          )}
        </p>
      </div>
    </li>
  );
}

function RepositorySection({ repository }: { repository: OpenSourceRepository }) {
  return (
    <section className="space-y-3">
      <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
        <Image
          src={repository.logo}
          alt=""
          width={40}
          height={40}
          unoptimized
          className={`size-10 rounded-md border border-[var(--border-default)] ${repository.logoOnLight ? "bg-white object-contain p-0.5" : "bg-[var(--sidebar-bg)] object-cover"}`}
        />
        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h3 className="text-lg font-semibold tracking-tight">
              <ExternalLink href={repository.url} className="text-[var(--foreground)]">{repository.name}</ExternalLink>
            </h3>
            <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs ${muted}`}>
              <StarIcon className="size-3" />
              {repository.stars} stars
            </span>
          </div>
          <p className={`text-sm leading-5 ${readable}`}>{repository.description}</p>
        </div>
      </header>
      <ul className={`${surface} divide-y divide-[var(--border-default)]`}>
        {repository.contributions.map((request) => <PullRequestRow key={request.number} request={request} />)}
      </ul>
    </section>
  );
}

export default function OpenSourceView() {
  const githubUser = new URL(siteConfig.githubUrl).pathname.split("/").filter(Boolean)[0];
  const query = `is:pr is:merged is:public author:${githubUser} -user:${githubUser} -org:memografter`;
  const pullRequestsUrl = `https://github.com/search?type=pullrequests&q=${encodeURIComponent(query)}`;

  return (
    <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-9">
      <div className="@container mx-auto max-w-[65rem] space-y-5">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl">Open Source</h1>
          <p className={`mt-2 leading-7 ${muted}`}>Building in the open and contributing to the tools I enjoy working with.</p>
        </header>
        <section aria-labelledby="maintainer-heading" className="space-y-3">
          <h2 id="maintainer-heading" className={sectionHeading}>Maintainer</h2>
          {MAINTAINED_PROJECTS.map((project) => <MaintainerCard key={project.contentPath} project={project} />)}
        </section>
        <section aria-labelledby="external-contributions-heading" className="space-y-4">
          <h2 id="external-contributions-heading" className={sectionHeading}>External contributions</h2>
          {OPEN_SOURCE_REPOSITORIES.map((repository) => <RepositorySection key={repository.url} repository={repository} />)}
        </section>
        <ExternalLink href={pullRequestsUrl} className={`text-sm hover:text-[var(--foreground)] ${muted}`}>
          <GitHubIcon className="mr-1 inline size-4 align-[-0.2em]" />
          View external contributions on GitHub
        </ExternalLink>
      </div>
    </main>
  );
}
