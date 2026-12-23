import type { NextConfig } from "next";
const config: NextConfig = {
  async redirects() {
    return [
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/our-story", destination: "/#about", permanent: false },
      { source: "/gallery", destination: "/#reels", permanent: false },
      { source: "/creators/:path*", destination: "/#creators", permanent: false },
      { source: "/services/:path*", destination: "/#contact", permanent: false },
    ];
  },
  images: { formats: ["image/avif", "image/webp"] } };
export default config;
