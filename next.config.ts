import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: "/brand-mark.svg" },
      { pathname: "/rose-stem.svg" },
      { pathname: "/velvet-noir.png" },
      { pathname: "/blush-garden.png" },
      { pathname: "/orchid-zen.png" },
      { pathname: "/arch-spray.png" },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
