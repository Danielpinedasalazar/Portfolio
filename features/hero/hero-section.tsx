import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, socialLinks } from "@/lib/site-config";

/**
 * Server Component, and intentionally free of entrance animation.
 *
 * The previous hero started every element at opacity 0 with delays up to 3.3s.
 * Chrome does not count an element at opacity 0 as painted, so that markup was
 * pushing the page's own LCP out by more than a second for decoration. This
 * paints on first frame; motion is reserved for content below the fold.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative z-10 px-5 pb-20 pt-32 sm:px-8 sm:pt-40"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-surface-1 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-label text-text-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-3 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-3" />
            </span>
            Open to Data Engineering and Software Engineering roles
          </p>

          <h1 className="text-balance text-[2.6rem] font-semibold leading-[1.05] tracking-display text-text-1 sm:text-5xl lg:text-6xl">
            I build the systems
            <br />
            data moves through.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-text-2">
            {siteConfig.role} with production experience across{" "}
            <span className="text-text-1">Django, Python and AWS</span> —
            designing data layers, event-driven synchronisation and the
            pipelines that feed them. Currently moving deeper into{" "}
            <span className="text-text-1">data engineering and MLOps</span>.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#projects">
                See the work
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg">
              <a href={siteConfig.cv} download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>

            <ul className="ml-1 flex items-center gap-1">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-text-3 transition-colors duration-fast hover:bg-surface-2 hover:text-text-1"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/*
          On mobile the portrait used to sit above everything, so the entire
          first screen was a photo and the headline started below the fold.
          Text leads now; the portrait follows and carries less weight.
        */}
        <div className="lg:order-last">
          <div className="relative mx-auto w-40 sm:w-48 lg:w-full lg:max-w-[300px]">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-brand/20 blur-[60px]"
            />
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-line-2 bg-surface-1">
              <Image
                src="/daniel-pineda.jpg"
                alt={`Portrait of ${siteConfig.name}`}
                width={600}
                height={600}
                sizes="(max-width: 1024px) 240px, 300px"
                className="h-full w-full object-cover"
                priority
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
