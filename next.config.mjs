// import bundleAnalyzer from '@next/bundle-analyzer';

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   images: {
//     domains: ["res.cloudinary.com", "cdn.sanity.io"],
//   },
//   compress: true,
//   swcMinify: true,
// };

// export default bundleAnalyzer({
//   enabled: process.env.ANALYZE === 'true',
// })(nextConfig);

import bundleAnalyzer from "@next/bundle-analyzer";

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN,
    SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID,
    SANITY_DATASET: process.env.SANITY_DATASET,
  },
  images: {
    domains: ["res.cloudinary.com", "cdn.sanity.io"],
  },
  compress: true,
  swcMinify: true,
  async redirects() {
    return [
      // Redirect old or redundant paths
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contactus",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // Rewrite custom paths for better UX or SEO
      {
        source: "/team",
        destination: "/ourteam",
      },
      {
        source: "/partners",
        destination: "/sponsors",
      },
    ];
  },
};

export default bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})(nextConfig);
