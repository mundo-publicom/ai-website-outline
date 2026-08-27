import type { NextConfig } from "next";

/**
 * GitHub Pages serves this repo from /ai-website-outline, so the build made by
 * .github/workflows/deploy.yml needs a basePath. Nothing else does — dev, and
 * any host that serves the app from a domain root, must stay at "/".
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";

const basePath = isGithubPages ? "/ai-website-outline" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  /*
    next/link and next/image prefix basePath themselves, but a raw asset URL
    written into markup — the hero's <video src> and poster — does not. This
    exposes the same value to `asset()` in src/lib/utils.ts.
  */
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
