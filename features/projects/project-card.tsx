import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Renders whatever narrative a project has. A project without a write-up
 * degrades to title + tagline + stack rather than showing empty headings.
 */
export function ProjectCard({ project }: { project: Project }) {
  const { links, image } = project;
  const isFeatured = Boolean(project.featured);

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-line-1 bg-surface-1 transition-colors duration-base hover:border-line-2 hover:bg-surface-2",
        isFeatured && "lg:flex-row",
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-surface-2",
          isFeatured ? "lg:w-[46%]" : "",
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 40vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className={cn(
            "w-full object-cover object-top transition-transform duration-slow ease-out group-hover:scale-[1.03]",
            isFeatured ? "h-52 lg:h-full" : "h-44",
          )}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent"
        />
        <span className="absolute left-3 top-3 rounded-md border border-line-2 bg-bg/70 px-2 py-0.5 text-[11px] text-text-2 backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-balance text-lg font-semibold leading-snug text-text-1">
          {project.title}
        </h3>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-text-2">
          {project.tagline}
        </p>

        {project.problem ? (
          <div className="mt-5">
            <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-text-4">
              The problem
            </h4>
            <p className="mt-1.5 text-pretty text-sm leading-relaxed text-text-3">
              {project.problem}
            </p>
          </div>
        ) : null}

        {project.decisions?.length ? (
          <div className="mt-5">
            <h4 className="text-[11px] font-medium uppercase tracking-[0.14em] text-text-4">
              Decisions
            </h4>
            <ul className="mt-2 space-y-2">
              {project.decisions.map((decision) => (
                <li
                  key={decision}
                  className="flex gap-2.5 text-sm leading-relaxed text-text-3"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[9px] h-px w-2.5 shrink-0 bg-brand-3/60"
                  />
                  <span className="text-pretty">{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {project.outcome ? (
          <p className="mt-5 border-l-2 border-brand-3/40 pl-3 text-pretty text-sm leading-relaxed text-text-2">
            {project.outcome}
          </p>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line-1 bg-surface-2 px-2 py-0.5 text-xs text-text-3"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4 pt-1">
          {links.live ? (
            <a
              href={links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-text-1 transition-colors duration-fast hover:text-brand-3"
            >
              {links.liveLabel ?? "Live demo"}
              <ArrowUpRight className="h-4 w-4" />
              <span className="sr-only">— {project.title}</span>
            </a>
          ) : null}

          {links.repo ? (
            <a
              href={links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-text-3 transition-colors duration-fast hover:text-text-1"
            >
              <Github className="h-4 w-4" />
              Source
              <span className="sr-only">— {project.title}</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
