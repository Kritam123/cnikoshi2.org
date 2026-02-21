import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cni.ratoguras.com",
      },
      {
        protocol:"https",
        hostname:"placehold.co"
      }
      // Add your API's image domain here when ready:
      // { protocol: "https", hostname: "your-api-domain.com" },
    ],
  },
};

export default nextConfig;
