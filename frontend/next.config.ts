import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for development
  reactStrictMode: true,
  // Output standalone build for Docker
  output: "standalone",
};

export default nextConfig;
