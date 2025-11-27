import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  // Configure webpack to ignore cache files and prevent lock conflicts
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ['**/.next/cache/**', '**/.next/dev/lock'],
      };
    }
    return config;
  },
};

export default nextConfig;
