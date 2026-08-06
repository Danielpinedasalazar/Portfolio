"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section is currently in view.
 *
 * Uses a single IntersectionObserver across all sections rather than a scroll
 * handler, so nothing runs between intersections. The rootMargin biases the
 * observation band toward the upper third of the viewport, which is where a
 * reader's attention actually sits — without it, the active link flips to the
 * next section while the current one still fills the screen.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
