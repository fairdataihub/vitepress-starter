import { loadEnv, type HeadConfig, type UserConfig } from "vitepress";

// Shown when a page is shared. Lives in docs/public, 1200x630.
const SHARE_IMAGE = "og-image.png";

/**
 * Generates the sitemap, robots.txt, canonical links and social sharing tags.
 * They all need absolute URLs, so they are left out when SITE_URL is not set.
 */
export function seo(): Pick<UserConfig, "sitemap" | "transformHead" | "vite"> {
  // Read from the environment or a .env file in the project root
  const { SITE_URL } = loadEnv("production", ".", "SITE_URL");

  if (!SITE_URL) return {};

  // The trailing slash keeps any subpath when resolving URLs against it
  const siteUrl = new URL(SITE_URL.replace(/\/*$/, "/")).href;
  const absolute = (path: string) => new URL(path, siteUrl).href;

  return {
    sitemap: { hostname: siteUrl },

    transformHead({ page, title, description, siteData }) {
      if (page === "404.md") return;

      // Matches cleanUrls: guide/foo.md -> guide/foo, guide/index.md -> guide/
      const pageUrl = (path: string) =>
        absolute(path.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, ""));
      const url = pageUrl(page);

      // Point search engines to the latest version of the page, if it has one
      const { routes, latestVersion } = siteData.themeConfig.versioning;
      const latestPage = page.replace(/^[^/]+/, latestVersion);
      const canonical = routes[latestVersion].includes(latestPage)
        ? pageUrl(latestPage)
        : url;

      const head: HeadConfig[] = [
        ["link", { rel: "canonical", href: canonical }],
        ["meta", { property: "og:type", content: "website" }],
        ["meta", { property: "og:site_name", content: siteData.title }],
        ["meta", { property: "og:title", content: title }],
        ["meta", { property: "og:description", content: description }],
        ["meta", { property: "og:url", content: url }],
        ["meta", { property: "og:image", content: absolute(SHARE_IMAGE) }],
        ["meta", { name: "twitter:card", content: "summary_large_image" }],
      ];
      return head;
    },

    vite: {
      plugins: [
        {
          name: "robots-txt",
          apply: (_config, { command, isSsrBuild }) =>
            command === "build" && !isSsrBuild,
          generateBundle() {
            this.emitFile({
              type: "asset",
              fileName: "robots.txt",
              source: `User-agent: *\nAllow: /\n\nSitemap: ${absolute("sitemap.xml")}\n`,
            });
          },
        },
      ],
    },
  };
}
