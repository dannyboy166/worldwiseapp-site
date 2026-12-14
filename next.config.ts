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
    return oldPaths.map((source) => ({ source, destination: "/", permanent: true }));
  },
};

export default nextConfig;
