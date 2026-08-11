import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // API proxying is handled by route handlers in:
  //   src/app/api/auth-proxy/[...path]/route.ts
  //   src/app/api/core-proxy/[...path]/route.ts
};

export default nextConfig;
