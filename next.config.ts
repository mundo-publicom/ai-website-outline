import type { NextConfig } from "next";

/**
 * GitHub Pages serves this repo from /ai-website-outline, so the build made by
 * .github/workflows/deploy.yml needs a basePath. Nothing else does — dev, and
 * any host that serves the app from a domain root, must stay at "/".
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGithubPages ? "/ai-website-outline" : "",
  images: { unoptimized: true },
};

export default nextConfig;
