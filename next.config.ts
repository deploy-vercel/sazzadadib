import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Keeps `next dev` from writing an AGENTS.md file into the project
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // The research page lives at /publications, its long-standing address
    return [{ source: '/research', destination: '/publications', permanent: false }];
  },
};

export default nextConfig;
