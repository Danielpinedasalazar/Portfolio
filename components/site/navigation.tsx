"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { LocalTime } from "./local-time";
import { useActiveSection } from "./use-active-section";

const sectionIds = navLinks.map((link) => link.href.slice(1));

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(sectionIds);

  /**
   * Scroll progress writes a CSS custom property through a ref instead of
   * going through setState. The previous version re-rendered the whole nav on
   * every scroll event to move a 1.5px bar; this touches one style property
   * once per frame and scales the bar on the compositor.
   */
  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      el.style.setProperty("--progress", `${Math.min(ratio, 1)}`);
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Close the mobile menu on Escape — expected of anything that traps attention.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-line-1 bg-bg/70 backdrop-blur-xl">
      <div
        ref={progressRef}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-brand-gradient"
        style={{ transform: "scaleX(var(--progress, 0))" }}
      />

      <nav aria-label="Main" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between py-4">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-text-1 transition-colors duration-fast hover:text-brand-3"
          >
            {siteConfig.name}
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative py-1 font-mono text-xs uppercase tracking-label transition-colors duration-base",
                      isActive
                        ? "text-text-1"
                        : "text-text-4 hover:text-text-2",
                    )}
                  >
                    {link.label}
                    {/* Marks position rather than decorating hover — it is the
                        one piece of nav state a long single page actually needs. */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-brand-3 transition-transform duration-base ease-out",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4">
            <div className="hidden text-xs lg:block">
              <LocalTime />
            </div>
            <button
              type="button"
              className="text-text-3 transition-colors duration-fast hover:text-text-1 md:hidden"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Animated with grid-template-rows so the panel can size to its content
          without measuring it in JavaScript. */}
      <div
        id="mobile-menu"
        className="grid overflow-hidden transition-[grid-template-rows] duration-base ease-out md:hidden"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="min-h-0">
          <ul className="border-t border-line-1 px-5 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2.5 text-text-2 transition-colors duration-fast hover:text-text-1"
                  onClick={() => setIsOpen(false)}
                  tabIndex={isOpen ? undefined : -1}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
