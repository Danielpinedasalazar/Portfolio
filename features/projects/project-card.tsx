import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { TechList } from "@/components/tech-list";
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
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line-1 bg-surface-1 transition-colors duration-base hover:border-line-2 hover:bg-surface-2",
        isFeatured && "lg:flex-row lg:items-start lg:gap-0",
      )}
    >
      {/* A hairline that warms on hover — the whole card responds, without
          anything moving. Motion on hover is what makes a grid feel restless. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-3/0 to-transparent transition-colors duration-slow group-hover:via-brand-3/40"
      />

      <div className={cn("shrink-0 p-3", isFeatured && "lg:w-[42%]")}>
        {/*
          The screenshot sits in an inset frame at a fixed aspect instead of
          stretching to the card's height. Previously the image column matched
          the text height, so object-cover showed a vertical sliver of a wide
          dashboard — unreadable and accidental-looking.
        */}
        <div className="relative overflow-hidden rounded-xl border border-line-1 bg-bg">
          <div
            className={cn(
              "relative",
              isFeatured ? "aspect-[16/10]" : "aspect-[16/9]",
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                isFeatured
                  ? "(max-width: 1024px) 92vw, 42vw"
                  : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
              }
              className="object-cover object-left-top transition-transform duration-slow ease-out group-hover:scale-[1.02]"
            />
          </div>
          <span className="absolute left-2.5 top-2.5 rounded border border-line-2 bg-bg/80 px-2 py-1 font-mono text-[10px] uppercase tracking-label text-text-3 backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        {/*
          On featured cards the outcome sits under the screenshot rather than
          at the end of the prose. It gives the image column real content —
          otherwise a 16:10 frame beside a tall narrative left a large dead
          area — and pairs the result with the thing it produced.
        */}
        {isFeatured && project.outcome ? (
          <p className="mt-3 hidden border-l border-brand-3/50 bg-surface-1 py-2.5 pl-4 pr-3 text-pretty text-sm leading-relaxed text-text-2 lg:block">
            {project.outcome}
          </p>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6 pt-3 lg:pt-6">
        <h3 className="text-balance text-lg font-semibold leading-snug tracking-display text-text-1">
          {project.title}
        </h3>
        <p className="mt-2 max-w-[62ch] text-pretty text-sm leading-relaxed text-text-2">
          {project.tagline}
        </p>

        {project.problem ? (
          <div className="mt-6">
            <h4 className="font-mono text-[10px] uppercase tracking-label text-text-4">
              Problem
            </h4>
            <p className="mt-2 max-w-[62ch] text-pretty text-sm leading-relaxed text-text-3">
              {project.problem}
            </p>
          </div>
        ) : null}

        {project.decisions?.length ? (
          <div className="mt-5">
            <h4 className="font-mono text-[10px] uppercase tracking-label text-text-4">
              Decisions
            </h4>
            <ul className="mt-2.5 space-y-2.5">
              {project.decisions.map((decision) => (
                <li
                  key={decision}
                  className="flex gap-3 text-sm leading-relaxed text-text-3"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-3/70"
                  />
                  <span className="max-w-[58ch] text-pretty">{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Hidden on large screens for featured cards, where it renders beside
            the screenshot instead. */}
        {project.outcome ? (
          <p
            className={cn(
              "mt-6 border-l border-brand-3/50 bg-surface-1 py-2 pl-4 pr-3 text-pretty text-sm leading-relaxed text-text-2",
              isFeatured && "lg:hidden",
            )}
          >
            {project.outcome}
          </p>
        ) : null}

        <TechList
          items={project.stack}
          label={`Stack for ${project.title}`}
          className="mt-6"
        />

        <div className="mt-auto flex flex-wrap items-center gap-5 pt-6">
          {links.live ? (
            <a
              href={links.live}
              target="_blank"
              rel="noreferrer"
              className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-text-1"
            >
              <span className="border-b border-brand-3/30 pb-0.5 transition-colors duration-fast group-hover/link:border-brand-3">
                {links.liveLabel ?? "Live demo"}
              </span>
              <ArrowUpRight className="h-4 w-4 text-brand-3 transition-transform duration-fast group-hover/link:-translate-y-px group-hover/link:translate-x-px" />
              <span className="sr-only">— {project.title}</span>
            </a>
          ) : null}

          {links.repo ? (
            <a
              href={links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-text-4 transition-colors duration-fast hover:text-text-1"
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
