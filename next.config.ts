import type { NextConfig } from "next";
import { basePath } from "./src/lib/site";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  devIndicators: false,
};

export default config;
