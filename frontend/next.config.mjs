import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

// This app lives inside the Hardhat repo, which has its own pnpm-lock.yaml.
// Pin the project root to this folder so Next.js doesn't pick the parent.
const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: projectRoot,
  turbopack: { root: projectRoot },
};

export default nextConfig;
