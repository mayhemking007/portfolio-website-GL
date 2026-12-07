import Image from "next/image";
import Link from "next/link";
import { currentActivities } from "@/lib/aboutData";
import { siteConfig } from "@/lib/siteConfig";
import GitHubActivityCalendar from "./GitHubActivityCalendar";
import DownloadIcon from "./icons/DownloadIcon";
import GitHubIcon from "./icons/GitHubIcon";
import LinkedInIcon from "./icons/LinkedInIcon";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";
const contactLink = `inline-flex size-9 items-center justify-center rounded-md text-[var(--foreground-muted)] hover:bg-[var(--sidebar-bg)] hover:text-[var(--foreground)] ${focusRing}`;
const activityIcons = {
  Building: "m4 6 6 6-6 6m9 0h7",
  Reading: "M12 5v15M3 4h4a5 5 0 0 1 5 5 5 5 0 0 1 5-5h4v14h-4a5 5 0 0 0-5 2 5 5 0 0 0-5-2H3z",
  Writing: "m4 16-1 5 5-1L21 7l-4-4zm10-10 4 4",
};

export default function AboutView() {
  return (
    <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-10 sm:px-8 sm:py-12">
      <article aria-labelledby="about-heading" className="@container mx-auto max-w-[65rem] space-y-8">
        <header className="grid items-start gap-x-4 gap-y-4 @min-[19rem]:grid-cols-[minmax(0,1fr)_auto] @min-[42rem]:grid-cols-[minmax(0,68ch)_auto] @min-[42rem]:justify-start @min-[42rem]:gap-x-7">
          <div className="min-w-0 self-center">
            <p className="text-sm text-[var(--foreground-muted)]">Hey there, I&apos;m</p>
            <h1 id="about-heading" className="mt-1.5 text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl @min-[42rem]:text-5xl">
              Sarthak Chaturvedi.
            </h1>
            <p className="mt-1.5 text-base text-[var(--foreground-muted)] @min-[32rem]:text-xl">
              Engineer, reader &amp; occasional writer.
            </p>
          </div>
          <Image
            src="/profile.jpg"
            alt="Samurai silhouette against a sunset"
            width={208}
            height={208}
            className="size-20 rounded-lg border border-[var(--border-default)] object-cover @min-[19rem]:col-start-2 @min-[19rem]:row-start-1 @min-[19rem]:self-center @min-[32rem]:size-32 @min-[42rem]:row-span-2 @min-[42rem]:size-52"
          />
          <div className="max-w-[68ch] space-y-3 leading-7 @min-[19rem]:col-span-2 @min-[42rem]:col-span-1">
            <p>
              I&apos;m a software engineer interested in backend systems, AI infrastructure, and understanding how things work under the hood.
            </p>
            <p>
              Currently, I work at Tata Consultancy Services. Outside of work, I build software independently, contribute to open source, and explore problems that make me curious.
            </p>
            <p>
              When I&apos;m away from the keyboard, you&apos;ll usually find me reading fiction, writing short stories, or playing badminton.
            </p>
          </div>
          <nav aria-label="Contact and résumé" className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-medium @min-[19rem]:col-span-2">
            <a className={`mr-1 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[var(--border-default)] px-2.5 hover:bg-[var(--sidebar-bg)] ${focusRing}`} href={siteConfig.resumeUrl} download="resume.pdf">
              <DownloadIcon className="size-4" />
              Resume download
            </a>
            <a className={contactLink} href={siteConfig.githubUrl} aria-label="GitHub" title="GitHub">
              <GitHubIcon className="size-5" />
            </a>
            <a className={contactLink} href={siteConfig.linkedInUrl} aria-label="LinkedIn" title="LinkedIn">
              <LinkedInIcon className="size-[1.125rem]" />
            </a>
            <a className={contactLink} href={siteConfig.xUrl} aria-label="X" title="X">
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.4l7.3-8.4L2 2h6.5l4.5 6.8L18.9 2ZM17.8 20h1.7L7.6 3.9H5.8L17.8 20Z" />
              </svg>
            </a>
            <a className={contactLink} href={siteConfig.emailUrl} aria-label="Email" title="Email">
              <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
          </nav>
        </header>

        <section aria-labelledby="current-activities-heading">
          <h2 id="current-activities-heading" className="text-xl font-semibold tracking-tight">What I&apos;m up to</h2>
          <ul className="mt-3 grid gap-3 @min-[40rem]:grid-cols-3">
            {currentActivities.map(({ label, title, description, href, cover, readingBooks }) => (
              <li key={label} className={`relative min-w-0 rounded-lg border border-[var(--border-default)] bg-[var(--sidebar-bg)] px-4 py-3.5 ${label === "Reading" ? "hover:border-[var(--accent)]" : ""}`}>
                <p className="flex items-center gap-2 text-xs font-medium text-[var(--foreground-muted)]">
                  <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d={activityIcons[label]} />
                  </svg>
                  {label}
                </p>
                <div className="mt-2 flex items-start gap-3">
                  {cover && (
                    <Image src={cover.src} alt={cover.alt} width={48} height={72} className="aspect-[2/3] w-12 shrink-0 rounded-sm object-cover" />
                  )}
                  <div className="min-w-0">
                    <h3 className="font-semibold">
                      {href ? (
                        <Link className={`rounded-sm text-[var(--accent)] hover:underline ${focusRing} ${label === "Reading" ? "after:absolute after:inset-0" : ""}`} href={href}>
                          {title}
                        </Link>
                      ) : title}
                    </h3>
                    {readingBooks?.length ? (
                      <ul className="mt-1 space-y-2 text-sm leading-5">
                        {readingBooks.map((book) => (
                          <li key={book.id}>
                            <p>{book.title}</p>
                            {book.author && <p className="text-[var(--foreground-muted)]">{book.author}</p>}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">{description}</p>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <GitHubActivityCalendar />
      </article>
    </main>
  );
}
