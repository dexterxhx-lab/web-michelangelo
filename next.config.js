/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['zgsqvaeapxjswiphklvh.supabase.co'],
    formats: ['image/webp', 'image/avif'],
  },
  // Enable standalone output for Docker deployment
  output: 'standalone',
}

module.exports = nextConfig
