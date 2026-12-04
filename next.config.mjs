/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Druzhe-website',
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
