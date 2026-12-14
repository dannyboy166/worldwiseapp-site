import type { NextConfig } from "next";

// Old WordPress URLs (pre Dec 2026) that no longer have a page go to the home page.
const oldPaths = [
  "/features",
  "/about-us",
  "/blog",
  "/blog/:path*",
  "/media",
  "/faq",
  "/contact",
  "/category/:path*",
  "/author/:path*",
  "/feed",
  "/comments/feed",
  "/wp-admin/:path*",
  "/wp-login.php",
  "/wp-content/:path*",
  "/xmlrpc.php",
  "/:slug(.*-sitemap\\.xml|sitemap_index\\.xml|wp-sitemap\\.xml)",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // www and the other WorldWise domains all go to the main domain
      ...["www.worldwiseapp.com.au", "worldwise.com.au", "www.worldwise.com.au", "worldwise.au", "www.worldwise.au"].map(
        (host) => ({
          source: "/:path*",
          has: [{ type: "host" as const, value: host }],
          destination: "https://worldwiseapp.com.au/:path*",
          permanent: true,
        }),
      ),
      ...oldPaths.map((source) => ({ source, destination: "/", permanent: true })),
    ];
  },
};

export default nextConfig;
