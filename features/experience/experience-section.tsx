import { experience } from "@/content/experience";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Production systems, end to end"
            description="Two platforms where I owned the data layer — from schema design through deployment."
          />
        </Reveal>

        <ol className="mt-14 space-y-4">
          {experience.map((role, index) => (
            <li key={role.slug}>
              <Reveal delay={index * 70}>
                <article className="group rounded-2xl border border-line-1 bg-surface-1 p-6 transition-colors duration-base hover:border-line-2 hover:bg-surface-2 sm:p-8">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-text-1">
                        {role.company}
                      </h3>
                      <p className="text-sm text-brand-3">{role.role}</p>
                    </div>
                    <time
                      dateTime={role.start}
                      className="shrink-0 text-sm tabular-nums text-text-4"
                    >
                      {role.period}
                    </time>
                  </div>

                  <p className="mt-5 max-w-3xl text-pretty leading-relaxed text-text-2">
                    {role.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {role.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-text-3"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-px w-3 shrink-0 bg-brand-3/60"
                        />
                        <span className="text-pretty">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {role.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line-1 bg-surface-2 px-2 py-0.5 text-xs text-text-3"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
