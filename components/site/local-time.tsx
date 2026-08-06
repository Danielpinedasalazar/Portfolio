"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: siteConfig.timeZone,
});

/**
 * The author's local time.
 *
 * The previous version rendered `new Date().toLocaleTimeString()`, which shows
 * the *visitor's* clock — a recruiter in Berlin saw their own time, which
 * communicates nothing. Pinning the zone is what makes this a signal about
 * working hours.
 *
 * Renders null until mounted so the server and client markup agree, and ticks
 * every 30s because the display has minute precision.
 */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span className="font-mono text-xs text-text-4">
      <span className="sr-only">Local time for Daniel: </span>
      {time} COT
    </span>
  );
}
