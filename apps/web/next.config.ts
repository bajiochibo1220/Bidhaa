import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/directory/health', destination: '/businesses/health', permanent: true },
    ];
  },
};

export default nextConfig;
