import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["@modelcontextprotocol/sdk"],
};

export default nextConfig;
