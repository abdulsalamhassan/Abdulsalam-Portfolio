import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      { source: "/projects/das-health", destination: "/projects/missioncare", permanent: true },
      { source: "/projects/simad-workforce", destination: "/projects/simad-staff-appraisal", permanent: true },
    ];
  },
};

export default nextConfig;
