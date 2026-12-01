import type { NextConfig } from "next";

const retiringInkHosts = ["headsalon.ink", "www.headsalon.ink"] as const;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "radix-ui",
      "@radix-ui/react-use-controllable-state",
    ],
  },
  // Temporary: keep .ink traffic on vercel.app until the domain expires.
  async redirects() {
    return retiringInkHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://headsalon.vercel.app/:path*",
      statusCode: 308,
    }));
  },
};

export default nextConfig;
