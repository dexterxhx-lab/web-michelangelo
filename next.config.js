/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [],
    formats: ['image/webp', 'image/avif'],
  },
  // Necesario para Docker standalone build
  output: 'standalone',
}

module.exports = nextConfig
