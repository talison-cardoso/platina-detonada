import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function createNextConfig(phase: string): NextConfig {
  const isDevServer = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    // Isolate dev artifacts from production `next build` (.next) so builds never
    // overwrite active dev CSS/JS chunks.
    distDir: isDevServer ? '.next-dev' : '.next',
    reactStrictMode: true,
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: false,
    },
    images: {
      dangerouslyAllowSVG: true,
      contentDispositionType: 'attachment',
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'media.retroachievements.org',
          port: '',
          pathname: '/**',
        },
        {
          protocol: 'https',
          hostname: 'raw.githubusercontent.com',
          port: '',
          pathname: '/PokeAPI/sprites/**',
        },
      ],
    },
    async headers() {
      return [
        {
          source: '/sw.js',
          headers: [
            {
              key: 'Cache-Control',
              value: 'no-cache, no-store, must-revalidate',
            },
          ],
        },
        {
          source: '/manifest.webmanifest',
          headers: [
            {
              key: 'Cache-Control',
              value: 'no-cache, must-revalidate',
            },
          ],
        },
      ];
    },
    output: 'standalone',
    transpilePackages: ['motion'],
    webpack: (config, { dev, isServer }) => {
      if (dev && !isServer && config.output) {
        config.output.chunkLoadTimeout = 180000;
      }
      if (dev && process.env.DISABLE_HMR === 'true') {
        config.watchOptions = {
          ignored: /.*/,
        };
      }
      return config;
    },
  };
}
