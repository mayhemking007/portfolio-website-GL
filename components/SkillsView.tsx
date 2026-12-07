import Image from "next/image";
import { ENGINEERING_CONCEPTS, getSkill, SKILLS_SECTIONS, type SkillKey } from "@/lib/skillsData";

const badgeSurface = "rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)]";
const categoryIcons = {
  code: "m7 7-5 5 5 5m10-10 5 5-5 5m-3-13-4 16",
  server: "M4 4h16v7H4zm0 9h16v7H4zM7 7.5h.01M7 16.5h.01",
  database: "M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6m0 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  search: "m21 21-5-5m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  sparkles: "M10 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zm9 10 1 3 3 1-3 1-1 3-1-3-3-1 3-1z",
  queue: "M4 6h16M4 12h11m-11 6h16m-3-8 3 2-3 2",
  activity: "M2 12h4l3-6 4 12 3-6h6",
  browser: "M3 4h18v16H3zM3 9h18M6 6.5h.01m3 0h.01",
};

function SkillBadge({ skill }: { skill: SkillKey }) {
  const { name, logo } = getSkill(skill);

  return (
    <li className={`${badgeSurface} inline-flex max-w-full min-w-0 items-center gap-2 px-2.5 py-1.5 text-sm leading-5`}>
      {logo && (
        <Image
          src={logo}
          alt=""
          width={18}
          height={18}
          unoptimized
          className={`shrink-0 ${skill === "aws" ? "rounded-sm bg-white" : ""}`}
        />
      )}
      <span>{name}</span>
    </li>
  );
}

export default function SkillsView() {
  return (
    <main className="min-h-0 min-w-0 flex-1 overflow-y-auto border-l border-[var(--border-default)] bg-[var(--background)] px-5 py-8 sm:px-8 sm:py-9">
      <div className="@container mx-auto max-w-[65rem] space-y-7 sm:space-y-8">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight @min-[32rem]:text-4xl">Skills</h1>
          <p className="mt-2 leading-7 text-[var(--foreground-muted)]">
            Technologies and engineering concepts I work with across professional and personal projects.
          </p>
        </header>

        <div className="grid gap-x-10 gap-y-5 @min-[40rem]:grid-cols-2">
          {SKILLS_SECTIONS.map(({ icon, title, skills }) => (
            <section key={icon} aria-labelledby={`skills-${icon}`} className="min-w-0 border-t border-[var(--border-default)] pt-4">
              <h2 id={`skills-${icon}`} className="flex items-center gap-2.5 font-semibold">
                <svg aria-hidden="true" className="size-[1.125rem] shrink-0 text-[var(--foreground-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d={categoryIcons[icon]} />
                </svg>
                {title}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => <SkillBadge key={skill} skill={skill} />)}
              </ul>
            </section>
          ))}
        </div>

        <section aria-labelledby="engineering-concepts-heading">
          <h2 id="engineering-concepts-heading" className="text-xl font-semibold tracking-tight">Engineering concepts</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ENGINEERING_CONCEPTS.map((concept) => (
              <li key={concept} className={`${badgeSurface} px-2.5 py-1.5 text-sm text-[color-mix(in_srgb,var(--foreground)_65%,var(--foreground-muted))]`}>
                {concept}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
