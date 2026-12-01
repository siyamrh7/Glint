import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // For now, product images live in /public/images and need no entry here.
    // When images move to a CDN/storage bucket, add its host, e.g.:
    // { protocol: "https", hostname: "res.cloudinary.com", pathname: "/<cloud-name>/**" }
    remotePatterns: [],
  },
};

export default nextConfig;
