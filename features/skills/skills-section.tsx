import { skillGroups } from "@/content/skills";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Stack"
            title="What I reach for"
            description="Ordered by where I spend my time, not by how the logos look. Everything here appears in shipped work."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.slug} delay={index * 60}>
              <div className="h-full rounded-2xl border border-line-1 bg-surface-1 p-5 transition-colors duration-base hover:border-line-2 hover:bg-surface-2">
                <div className="flex items-center gap-2.5">
                  <group.icon
                    aria-hidden="true"
                    className="h-4 w-4 text-brand-3"
                  />
                  <h3 className="text-sm font-semibold text-text-1">
                    {group.category}
                  </h3>
                </div>

                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[13px] leading-relaxed text-text-3"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
