import { projects } from "@/content/projects";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Projects"
            title="Selected work"
            description="Each of these solved a problem I could state before I started. The engineering decisions are the interesting part, so they are written down."
          />
        </Reveal>

        {/* Three columns, so the two featured projects span the full row and
            the three remaining cards fill one row exactly — a two-column grid
            left the last card orphaned beside an empty cell. */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 60}
              className={cn(
                "h-full",
                project.featured && "sm:col-span-2 lg:col-span-3",
              )}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
