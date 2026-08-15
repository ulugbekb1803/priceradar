/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Product images are generated locally (SVG data-URIs) in this mock build.
    // When a real backend/CDN is connected, add allowed remote domains here, e.g.:
    // remotePatterns: [{ protocol: 'https', hostname: 'cdn.priceradar.uz' }],
  },
};

module.exports = nextConfig;
