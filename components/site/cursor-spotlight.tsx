"use client";

import { useEffect, useRef } from "react";

/**
 * A soft light that follows the pointer.
 *
 * Deliberately does not use React state. The previous implementation called
 * setState on every mousemove, so each pointer movement re-rendered a
 * full-viewport element through React. Here the handler writes two CSS custom
 * properties straight to the node and React never re-renders after mount.
 *
 * Writes are batched into a rAF so several moves inside one frame collapse
 * into a single style mutation.
 */
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Pointer light is meaningless on touch, and the listener is pure cost.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
    };

    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      frame ||= requestAnimationFrame(paint);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    el.dataset.active = "true";

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 opacity-0 transition-opacity duration-slow data-[active=true]:opacity-100"
      style={{
        background:
          "radial-gradient(600px circle at var(--x, -1000px) var(--y, -1000px), rgb(var(--brand) / 0.08), transparent 55%)",
      }}
    />
  );
}
