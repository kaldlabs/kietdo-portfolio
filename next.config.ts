import type { NextConfig } from "next"

const isProduction = process.env.NODE_ENV === "production"
const basePath = isProduction ? "/kietdo-portfolio" : ""

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
}

export default nextConfig
