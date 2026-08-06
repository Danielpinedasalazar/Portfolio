import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { siteConfig } from "@/lib/site-config";
import { CopyEmailButton } from "./copy-email-button";

export function ContactSection() {
  return (
    <section id="contact" className="relative z-10 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line-2 bg-surface-1 px-6 py-14 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-brand/15 blur-[70px]"
            />

            <div className="relative mx-auto max-w-xl">
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-1 sm:text-4xl">
                Let&rsquo;s talk about data
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-text-3">
                I&rsquo;m looking for data engineering roles and internships
                where I can keep building pipelines and the infrastructure
                underneath them. If that&rsquo;s what you&rsquo;re hiring for,
                get in touch.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg">
                  <a href={`mailto:${siteConfig.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Send an email
                  </a>
                </Button>
                <CopyEmailButton />
              </div>

              <p className="mt-6 select-all text-sm tabular-nums text-text-4">
                {siteConfig.email}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
