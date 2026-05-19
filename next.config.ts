import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["bcryptjs"],
  async redirects() {
    return [
      {
        source: "/library",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/interests",
        destination: "/resources",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
