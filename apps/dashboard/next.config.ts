import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(process.cwd(), "../..")
  },
  transpilePackages: ["@nova-hr-lite/shared"]
};

export default nextConfig;
