import { siteConfig, socialLinks } from "@/lib/site-config";

/** Server Component — no interactivity, so it ships no JavaScript. */
export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line-1 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="font-mono text-xs text-text-4">
          {/* Computed, not hard-coded — the previous footer said 2026 forever. */}
          © {new Date().getFullYear()} {siteConfig.name}
        </p>

        <ul className="flex items-center gap-6">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="block text-text-4 transition-colors duration-fast hover:text-text-1"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
