import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/auth-proxy/:path*',
        destination: 'http://3.6.123.11:3302/:path*',
      },
      {
        source: '/api/core-proxy/:path*',
        destination: 'http://3.6.123.11:3301/:path*',
      },
    ];
  },
};

export default nextConfig;
