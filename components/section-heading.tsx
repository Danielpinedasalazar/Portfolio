import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Small uppercase label above the title. Orients without competing. */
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
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-brand-3">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-1 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-text-3">
          {description}
        </p>
      ) : null}
    </div>
  );
}
