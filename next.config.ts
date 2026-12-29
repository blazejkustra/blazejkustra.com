import type { NextConfig } from "next";
import imageWidths from "./lib/image-widths.json";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    ...imageWidths,
  },
};

export default nextConfig;
