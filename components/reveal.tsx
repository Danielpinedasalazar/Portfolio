"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger offset in ms. Keep small — this is punctuation, not choreography. */
  delay?: number;
}

/**
 * Scroll-triggered reveal.
 *
 * This is the only client component involved in animating the page, which is
 * what lets every section around it stay a Server Component: children are
 * passed in as props and rendered on the server.
 *
 * Hiding is opt-in via the `js` class that layout.tsx sets before first paint,
 * so with JavaScript disabled or broken the content is simply visible rather
 * than stuck at opacity 0.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      el.dataset.revealed = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.revealed = "true";
        // Reveal once. Re-animating on scroll-back is the tell of a template.
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      style={
        delay
          ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
