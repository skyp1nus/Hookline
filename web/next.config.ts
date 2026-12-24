import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this app (multiple lockfiles exist higher up).
  turbopack: {
    root: __dirname,
  },
  // Self-contained server output for the Docker image.
  output: "standalone",
  // Off, as before 16.3: `next dev` would create an AGENTS.md here, and an upgrade reminder can stop
  // `next dev` and `next build` when a coding agent runs them.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
