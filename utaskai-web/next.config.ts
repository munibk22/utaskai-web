import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Next.js focused on this deployable application. The main repository
  // may contain other applications with their own package-lock files later.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
