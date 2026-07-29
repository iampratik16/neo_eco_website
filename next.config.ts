import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    // Prefer modern formats for next/image optimisation.
    formats: ["image/avif", "image/webp"],
    // Next 16 requires non-default quality values to be allow-listed.
    qualities: [70, 75],
  },

  /**
   * Redirect map. Driven by the crawl in PLAN.md.
   * Confirmed from the live GoDaddy sitemap: the old online store lived under /ols.
   * TODO: once the Google Search Console "Pages" export is provided, add a 301 for every
   * remaining indexed URL here so nothing 404s. No indexed URL may be lost.
   * Done 29 Jul 2026: every URL in the GSC "Not found (404)" export is covered below.
   */
  async redirects() {
    return [
      // Old GoDaddy online store -> services hub (closest intent).
      { source: "/ols/products", destination: "/services", permanent: true },
      { source: "/ols/:path*", destination: "/services", permanent: true },
      // Common GoDaddy default path variants (safe, low-risk).
      { source: "/home", destination: "/", permanent: true },
      { source: "/home-1", destination: "/", permanent: true },

      // WordPress-era URLs still in Google's index. Source: Search Console
      // "Not found (404)" export, 29 Jul 2026. The other 8 URLs in that export
      // already resolve, because trailingSlash:false strips the slash onto a real page.
      { source: "/services/windows-cleaning", destination: "/services/window-cleaning", permanent: true },
      { source: "/services/residential-cleaning", destination: "/services", permanent: true },
      // WP archive routes, wildcarded to catch siblings that were never indexed.
      { source: "/author/:path*", destination: "/about", permanent: true },
      { source: "/category/:path*", destination: "/blog", permanent: true },
      // Old WP posts. No equivalent article on the new site; the blog is the closest intent.
      { source: "/tips-to-keep-your-bedroom-fresh-and-clean", destination: "/blog", permanent: true },
      { source: "/things-to-know-choosing-a-cleaning-service", destination: "/blog", permanent: true },
      { source: "/hello-world", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
