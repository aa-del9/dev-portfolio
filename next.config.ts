import type { NextConfig } from "next"

// Import env here to validate during build. Next compiles next.config.ts
// itself, so the .ts module can be imported directly — jiti's ESM build
// has top-level await, which breaks Next's require() of the compiled
// config (ERR_REQUIRE_ASYNC_MODULE).
import "./lib/env/server"

const nextConfig: NextConfig = {}

export default nextConfig
