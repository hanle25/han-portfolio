import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.12.247"],
  // The resume used to live at /resume.pdf; keep old links working.
  async redirects() {
    return [
      {
        source: "/resume.pdf",
        destination: "/Han_Le_Resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
