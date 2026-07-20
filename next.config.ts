import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mzosykppjqzzxxlipxjd.supabase.co",
      },
    ],
  },
};

export default nextConfig;