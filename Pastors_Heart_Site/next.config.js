/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
      {
        source: '/card',
        destination: '/pastors-heart-card.html',
      },
    ]
  },
}

module.exports = nextConfig
