import Image from "next/image";
import { EXPERIENCE_ENTRIES } from "@/lib/experienceData";

const iconBase = "https://cdn.simpleicons.org";
const surface = "rounded-lg border border-[var(--border-default)] bg-[var(--sidebar-bg)]";
const sectionHeading = "text-xl font-semibold tracking-tight";

const contributionIcons = {
  database: "M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6m0 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  plug: "M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-12 0V8Zm6 9v4",
  search: "M21 21l-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  shield: "M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z",
  shieldCheck: "M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Zm-3-10 2 2 4-4",
};

export default function ExperienceView() {
  return (
    <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-9">
      <div className="@container mx-auto max-w-[65rem] space-y-6">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl">Experience</h1>
        </header>

        {EXPERIENCE_ENTRIES.map((entry) => (
          <article key={entry.id} aria-labelledby={`${entry.id}-company`} className="space-y-6">
            <header className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
              <Image
                src={entry.companyLogo}
                alt=""
                width={64}
                height={64}
                className={`${surface} size-14 object-contain @min-[32rem]:size-16`}
              />
              <div>
                <h2 id={`${entry.id}-company`} className="text-xl font-semibold tracking-tight @min-[32rem]:text-[1.65rem]">
                  {entry.company}
                </h2>
                <p className="mt-1 font-medium">{entry.role}</p>
                <ul className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[var(--foreground-muted)]">
                  <li>{entry.period}</li>
                  <li>{entry.employmentType}</li>
                  {entry.current && (
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-green-500" />
                      Current role
                    </li>
                  )}
                </ul>
              </div>
            </header>

            <section aria-labelledby={`${entry.id}-project`}>
              <h3 id={`${entry.id}-project`} className={sectionHeading}>{entry.project.name}</h3>
              <p className="mt-2 max-w-[80ch] leading-7">{entry.project.description}</p>

              <ul aria-label="Professional tech stack" className="mt-3 flex flex-wrap gap-2">
                {entry.techStack.map(({ name, iconSlug }) => (
                  <li key={name} className={`${surface} inline-flex items-center gap-2 px-2.5 py-1.5 text-sm`}>
                    {iconSlug && (
                      <Image
                        src={`${iconBase}/${iconSlug}/64748b/94a3b8`}
                        alt=""
                        width={14}
                        height={14}
                        unoptimized
                        className="size-3.5 shrink-0"
                      />
                    )}
                    {name}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Engineering impact">
              <ul className="grid gap-3 @min-[32rem]:grid-cols-3">
                {entry.impact.map(({ value, label }) => (
                  <li key={label} className={`${surface} px-4 py-3.5`}>
                    <p className="text-2xl font-semibold tabular-nums tracking-tight">{value}</p>
                    <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">{label}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${entry.id}-contributions`}>
              <h3 id={`${entry.id}-contributions`} className={sectionHeading}>Selected contributions</h3>
              <ul className="mt-1 divide-y divide-[var(--border-default)]">
                {entry.contributions.map(({ icon, title, description: summary }) => (
                  <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-3.5 sm:gap-4">
                    <span className={`${surface} grid size-9 place-items-center text-[var(--foreground-muted)]`}>
                      <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                        <path d={contributionIcons[icon]} />
                      </svg>
                    </span>
                    <div>
                      <h4 className="text-base font-semibold @min-[32rem]:text-lg">{title}</h4>
                      <p className="mt-1 max-w-[85ch] leading-6">
                        {typeof summary === "string" ? summary : (
                          <>{summary.before}<strong className="font-semibold">{summary.outcome}</strong>{summary.after}</>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        ))}
      </div>
    </main>
  );
}
