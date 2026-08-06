import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Two-digit index, e.g. "01". Gives the page a readable spine. */
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}

/**
 * One heading treatment for every section.
 *
 * Previously each section hand-rolled its own h2 with slightly different
 * sizes, weights and margins, which is how three sections ended up with three
 * different visual hierarchies on the same page.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-label text-text-4">
        <span className="text-brand-3">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-line-2" />
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-semibold tracking-display text-text-1 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[58ch] text-pretty leading-relaxed text-text-3">
          {description}
        </p>
      ) : null}
    </div>
  );
}
