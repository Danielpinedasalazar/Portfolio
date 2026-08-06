/** @type {import('next').NextConfig} */
const nextConfig = {
  // Type errors now fail the build. `pnpm typecheck` passes, so this costs
  // nothing today and stops the next regression reaching production silently.
  typescript: {
    ignoreBuildErrors: false,
  },

  // Lint runs in CI rather than in the build: same coverage, faster deploys,
  // and a lint-only failure never blocks a hotfix.
  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    // Was `unoptimized: true`, which served the raw 1.7 MB project-3.png to
    // every visitor. Next now emits resized AVIF/WebP variants per breakpoint.
    formats: ["image/avif", "image/webp"],
  },

  poweredByHeader: false,
};

export default nextConfig;
