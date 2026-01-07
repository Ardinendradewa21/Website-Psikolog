import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Allow development requests from local network hosts (e.g. 192.168.1.8).
  // Make sure the string matches the exact origin (protocol + host + optional port).
  allowedDevOrigins: [
    // common localhost variants
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    // local network host (with and without explicit port)
    "http://192.168.1.8:3000",
    "http://192.168.1.8",
  ],
};

export default nextConfig;
