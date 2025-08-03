/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
  trailingSlash: false,
  generateEtags: false,
}

module.exports = nextConfig 