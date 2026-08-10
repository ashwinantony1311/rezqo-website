import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow physical devices on the local network to load dev JS chunks (e.g. iPhone at 192.168.x.x).
  allowedDevOrigins: ["192.168.1.6"],
};

export default nextConfig;
