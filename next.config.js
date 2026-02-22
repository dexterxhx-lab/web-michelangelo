const { withSentryConfig } = require('@sentry/nextjs');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['zgsqvaeapxjswiphklvh.supabase.co'],
    formats: ['image/webp', 'image/avif'],
  },
  // Enable standalone output for Docker deployment (optional for Vercel, but good practice)
  output: 'standalone',
}

module.exports = withSentryConfig(
  nextConfig,
  {
    // For all available options, see:
    // https://github.com/getsentry/sentry-webpack-plugin#options
    org: "michelangelo-pizzeria",
    project: "web-michelangelo",
    silent: !process.env.CI,
    widenClientFileUpload: true,
    transpileClientSDK: true,
    hideSourceMaps: true,
    disableLogger: true,
  }
);
