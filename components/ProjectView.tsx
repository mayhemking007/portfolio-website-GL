import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import type { Flow, Project } from "@/lib/projectData";
import GitHubIcon from "./icons/GitHubIcon";

const muted = "text-[var(--foreground-muted)]";
const border = "border-[var(--border-default)]";
const surface = `border ${border} bg-[var(--sidebar-bg)]`;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";
const linkIcons = {
  site: "M2 8h12M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2Zm0 0c-3 3-3 9 0 12 3-3 3-9 0-12Z",
  package: "m8 2 6 3v6l-6 3-6-3V5l6-3ZM2 5l6 3 6-3M8 8v6",
  docs: "M8 4c-2-1.5-4-1.5-6-1v9c2-.5 4-.5 6 1 2-1.5 4-1.5 6-1V3c-2-.5-4-.5-6 1Zm0 0v9",
  play: "M5 2.5v11l8-5.5-8-5.5Z",
};

function ProjectLinks({ links }: { links: Project["links"] }) {
  return (
    <ul aria-label="Project links" className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
      {links.map(({ label, url, kind }) => (
        <li key={url}>
          <a href={url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-7 items-center gap-1.5 rounded-sm text-sm text-[var(--accent)] underline-offset-4 hover:underline ${focus}`}>
            {kind === "github" ? <GitHubIcon className="size-4" /> : (
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d={linkIcons[kind]} />
              </svg>
            )}
            {label}
            <span aria-hidden="true" className={muted}>↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={`border-t pt-5 ${border}`}>
      <h2 id={id} className="mb-3 text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function ArchitectureFlow({ flow }: { flow: Flow }) {
  return (
    <figure className={`rounded-lg p-3 sm:p-4 ${surface}`}>
      <figcaption className="mb-3 text-sm font-semibold">{flow.title}</figcaption>
      <ol className={`flex flex-col items-stretch ${flow.topics ? "" : "@min-[50rem]:flex-row @min-[50rem]:items-stretch"}`}>
        {flow.steps.map((step, index) => {
          const topic = flow.topics?.[index];
          return (
            <li key={step} className={`flex flex-col ${flow.topics ? "" : "@min-[50rem]:flex-1 @min-[50rem]:flex-row"}`}>
              <span className={`flex min-w-0 flex-1 items-center justify-center rounded-md border bg-[var(--background)] px-3 py-2 text-center text-sm font-medium ${border}`}>
                {step}
              </span>
              {index < flow.steps.length - 1 && (
                <span className={`flex min-h-7 shrink-0 items-center justify-center gap-2 px-2 ${muted}`}>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 rotate-90 ${flow.topics ? "" : "@min-[50rem]:rotate-0"}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                  {topic && <code className="text-xs">{topic}</code>}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {flow.note && <p className={`mt-3 text-sm leading-6 ${muted}`}>{flow.note}</p>}
    </figure>
  );
}

function ProjectImage({ image }: { image: NonNullable<Project["screenshots"]>[number] }) {
  return (
    <figure>
      <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`View ${image.alt} at full size (opens in a new tab)`} className={`block rounded-lg ${focus}`}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1150px) 520px, (min-width: 760px) 65vw, 95vw" className={`h-auto w-full rounded-lg border ${border}`} />
      </a>
      <figcaption className={`mt-2 text-sm leading-5 ${muted}`}>{image.caption}</figcaption>
    </figure>
  );
}

const syntaxTokens = /("(?:[^"\\]|\\.)*"|\b(?:import|from|const|new|await)\b)/g;

function CodeExample({ example }: { example: NonNullable<Project["examples"]>[number] }) {
  return (
    <figure className="min-w-0">
      <figcaption className="mb-2 text-sm font-medium">{example.label}</figcaption>
      <pre tabIndex={0} className={`overflow-x-auto rounded-lg p-4 text-xs leading-6 sm:text-sm ${surface} ${focus}`}>
        <code className={`language-${example.language}`}>
          {example.language === "bash" ? example.code.split("\n").map((line, index) => {
            const commandEnd = line.indexOf(" ");
            return <Fragment key={line}>{index > 0 && "\n"}<span className="text-[var(--accent)]">{line.slice(0, commandEnd)}</span>{line.slice(commandEnd)}</Fragment>;
          }) : example.code.split(syntaxTokens).map((part, index) =>
            index % 2 ? <span key={index} className={part.startsWith('"') ? "text-emerald-700 dark:text-emerald-300" : "text-[var(--accent)]"}>{part}</span> : part,
          )}
        </code>
      </pre>
    </figure>
  );
}

export default function ProjectView({ project }: { project: Project }) {
  return (
    <main className={`min-h-0 min-w-0 flex-1 overflow-y-auto border-l bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-9 ${border}`}>
      <article className="@container mx-auto max-w-[65rem] space-y-6">
        <header>
          <div className="flex items-start gap-3 sm:gap-4">
            {project.logo && <Image src={project.logo} alt="" width={56} height={56} className={`size-11 shrink-0 rounded-lg object-contain sm:size-14 ${surface}`} />}
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl">{project.name}</h1>
              <p className={`mt-1 leading-6 ${muted}`}>{project.subtitle}</p>
            </div>
          </div>
          <p className={`mt-3 flex flex-wrap items-center gap-x-2 text-sm ${muted}`}>
            {project.type}
            {project.role && <><span aria-hidden="true">·</span>{project.role}</>}
          </p>
          <p className="mt-2 max-w-[76ch] leading-7">{project.description}</p>
          <ProjectLinks links={project.links} />
        </header>

        {!!project.highlights?.length && (
          <dl aria-label="Project highlights" className={`grid grid-cols-2 gap-x-4 gap-y-3 border-y py-3 @min-[40rem]:flex @min-[40rem]:flex-wrap @min-[40rem]:gap-x-8 ${border}`}>
            {project.highlights.map(({ value, label }) => (
              <div key={label} className="flex min-w-0 flex-1 flex-col @min-[40rem]:min-w-36">
                <dt className={`text-xs ${muted}`}>{label}</dt>
                <dd className="order-first wrap-anywhere text-base font-semibold tabular-nums @min-[40rem]:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <section aria-labelledby="technology-heading">
          <h2 id="technology-heading" className={`mb-2 text-sm font-medium ${muted}`}>Technology stack</h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => <li key={tech} className={`rounded-md px-2.5 py-1 text-xs ${surface}`}>{tech}</li>)}
          </ul>
        </section>

        <Section id="overview-heading" title="Overview">
          <p className="max-w-[76ch] leading-7">{project.overview}</p>
        </Section>

        {!!project.flows?.length && (
          <Section id="architecture-heading" title="System architecture">
            <div className={`grid gap-3 ${project.flows.some((flow) => flow.topics) ? "max-w-3xl" : ""}`}>
              {project.flows.map((flow) => <ArchitectureFlow key={flow.title} flow={flow} />)}
            </div>
            {project.architectureImage && (
              <details className="mt-3 text-sm">
                <summary className={`w-fit cursor-pointer rounded-sm text-[var(--accent)] ${focus}`}>Original pipeline diagram</summary>
                <div className="mt-3"><ProjectImage image={project.architectureImage} /></div>
              </details>
            )}
          </Section>
        )}

        {!!project.capabilities?.length && (
          <Section id="capabilities-heading" title="Key capabilities">
            <ul className="grid list-disc gap-x-8 gap-y-1 pl-5 leading-6 @min-[44rem]:grid-cols-2">
              {project.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
            </ul>
          </Section>
        )}

        {!!project.decisions?.length && (
          <Section id="decisions-heading" title="Engineering decisions">
            <div className="grid gap-x-8 gap-y-4 @min-[38rem]:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
              {project.decisions.map(({ title, description }) => (
                <div key={title}>
                  <h3 className="mb-1 font-semibold">{title}</h3>
                  <p className={`text-sm leading-6 ${muted}`}>{description}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {!!project.screenshots?.length && (
          <Section id="preview-heading" title="Product preview">
            <div className="grid gap-4 @min-[38rem]:grid-cols-2">
              {project.screenshots.map((image) => <ProjectImage key={image.src} image={image} />)}
            </div>
          </Section>
        )}

        {!!project.examples?.length && (
          <Section id="setup-heading" title="Getting started">
            <div className="grid min-w-0 gap-4">
              {project.examples.map((example) => <CodeExample key={example.label} example={example} />)}
            </div>
          </Section>
        )}
      </article>
    </main>
  );
}
