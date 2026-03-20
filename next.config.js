/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Enable compression
  compress: true,
  // Generate ETags for better caching
  generateEtags: true,
  // Trailing slash for better SEO
  trailingSlash: true,
  // Power by header removal for security
  poweredByHeader: false,
}

module.exports = nextConfig
