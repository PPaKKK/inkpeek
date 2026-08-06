import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.219.155"],
  async redirects() {
    return [
      // Permanent redirect from the old Vercel subdomain to the custom domain,
      // so search engines consolidate signals on inkpeek.co instead of seeing
      // two duplicate sites. Vercel does not add this automatically.
      {
        source: "/:path*",
        has: [{ type: "host", value: "inkpeek.vercel.app" }],
        destination: "https://inkpeek.co/:path*",
        permanent: true, // 308
      },
    ];
  },
};

export default nextConfig;
