import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value:
              "frame-ancestors 'self' https://*.crazygames.com https://crazygames.com",
          },
          {
            key: 'X-Frame-Options',
            value: 'ALLOW-FROM https://crazygames.com',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
