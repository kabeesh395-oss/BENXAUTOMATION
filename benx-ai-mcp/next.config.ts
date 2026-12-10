import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: { serverComponentsExternalPackages: ["@modelcontextprotocol/sdk"] },
};

export default nextConfig;
