import { SKILLS_SECTIONS } from "@/lib/skillsData";

const ICON_BASE = "https://cdn.simpleicons.org";
const ICON_SIZE = 18;

function SkillIcon({ slug, name }: { slug: string; name: string }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      <img
        src={`${ICON_BASE}/${slug}`}
        alt=""
        width={ICON_SIZE}
        height={ICON_SIZE}
        className="shrink-0"
      />
      <span className="truncate">{name}</span>
    </span>
  );
}

export default function SkillsView() {
  return (
    <>
      <h1 className="mb-4 mt-6 border-b border-[var(--border-default)] pb-2 font-sans text-2xl font-semibold text-[var(--foreground)]">
        Skills
      </h1>
      <p className="mb-6 font-sans text-[var(--foreground-muted)] leading-relaxed">
        Technologies and tools I frequently use to build scalable backend systems and developer infrastructure.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        {SKILLS_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="rounded-md border border-[var(--border-default)] bg-[var(--background)] p-4"
          >
            <h2 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              {section.title}
            </h2>
            <ul className="flex flex-wrap gap-2 font-sans text-sm text-[var(--foreground)]">
              {section.items.map((item) => (
                <li key={item.name}>
                  <span className="inline-flex max-w-full items-center rounded-md border border-[var(--border-default)] bg-[var(--sidebar-bg)] px-3 py-2 shadow-sm">
                    <SkillIcon slug={item.slug} name={item.name} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
