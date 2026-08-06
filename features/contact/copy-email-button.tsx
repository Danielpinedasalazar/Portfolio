"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

type CopyState = "idle" | "copied" | "error";

/**
 * The previous version called navigator.clipboard.writeText() with no error
 * handling and set "Copied!" unconditionally — so on a denied permission or a
 * non-secure context it lied. It also announced nothing to screen readers.
 */
export function CopyEmailButton() {
  const [state, setState] = useState<CopyState>("idle");
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeout.current), []);

  const copy = async () => {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setState("copied");
    } catch {
      setState("error");
    }
    timeout.current = setTimeout(() => setState("idle"), 2400);
  };

  return (
    <>
      <Button type="button" onClick={copy} variant="outline" size="lg">
        {state === "copied" ? (
          <Check className="mr-2 h-4 w-4 text-brand-3" />
        ) : (
          <Copy className="mr-2 h-4 w-4" />
        )}
        {state === "copied"
          ? "Copied"
          : state === "error"
            ? "Press Ctrl+C"
            : "Copy email"}
      </Button>

      {/* Announced to assistive tech; the icon swap alone is invisible to it. */}
      <span aria-live="polite" className="sr-only">
        {state === "copied"
          ? "Email address copied to clipboard"
          : state === "error"
            ? "Could not copy automatically. The address is shown on screen."
            : ""}
      </span>
    </>
  );
}
