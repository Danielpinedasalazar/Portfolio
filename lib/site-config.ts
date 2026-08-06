import { Github, Linkedin, Mail } from "lucide-react";
import type { SocialLink } from "./types";

/**
 * Single source of truth for identity and outbound links.
 * Previously duplicated between the hero and the footer, which meant a changed
 * profile URL had to be remembered in two files.
 */
export const siteConfig = {
  name: "Daniel Pineda",
  /** Positioning line. Kept short enough to work as a page title. */
  role: "Full-Stack Engineer",
  email: "daniel.pineda73@eia.edu.co",
  /** Where the deployed site lives — used for metadataBase, OG and sitemap. */
  url: "https://portfolio-eta-kohl-24.vercel.app",
  locale: "en_US",
  /** Author's timezone, surfaced in the nav to signal working hours. */
  timeZone: "America/Bogota",
  github: "https://github.com/Danielpinedasalazar",
  linkedin: "https://www.linkedin.com/in/daniel-pineda-2b7204341",
  cv: "/cv.pdf",
} as const;

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
];

export const navLinks = [
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
