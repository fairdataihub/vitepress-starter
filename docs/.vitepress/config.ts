import { defineVersionedConfig } from "@viteplus/versions";
import type { MarkdownRenderer, UserConfig } from "vitepress";
import { mathMarkdown } from "./math";
import { mermaidMarkdown } from "./mermaid";
import { seo } from "./seo";

const { vite: seoVite, ...seoConfig } = seo();

// https://vitepress.dev/reference/site-config
export default defineVersionedConfig({
  title: "VitePress Starter",
  description: "A VitePress starter template",
  lang: "en-US",

  cleanUrls: true,

  head: [["link", { rel: "icon", href: "/favicon.ico" }]],

  ...seoConfig,

  // https://viteplus.github.io/versions/v3.2.x/guide/config/configuration.html
  versionsConfig: {
    // Name of the version in docs/src, used in its URLs: /v1.x/guide/...
    // Use "latest" if you don't need versions, or remove the plugin (see README)
    // current: "latest",
    current: "v1.x",
    // The nav uses the VersionSwitcher component instead of the built-in menu
    versionSwitcher: false,
    // Canonical links are added in seo.ts
    canonical: false,
  },

  markdown: {
    config(md: MarkdownRenderer) {
      mathMarkdown(md);
      mermaidMarkdown(md);
    },
  },

  // Cast because the plugin's config type is too deep for TypeScript to compare
  // with Vite's. "satisfies" still checks the options.
  vite: {
    ...seoVite,
    // Pre-bundle so the dev server doesn't reload on the first diagram
    optimizeDeps: { include: ["mermaid"] },
    // Mermaid's lazy-loaded chunks are larger than Vite's 500 kB default
    build: { chunkSizeWarningLimit: 2000 },
  } satisfies UserConfig["vite"] as object,

  // https://vitepress.dev/reference/default-theme-config
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Guide", link: "/guide/getting-started" },
      { component: "VersionSwitcher" },
    ],

    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting Started", link: "/guide/getting-started" },
          { text: "Markdown Examples", link: "/guide/markdown-examples" },
        ],
      },
    ],

    socialLinks: [{ icon: "github", link: "https://github.com/fairdataihub" }],

    search: {
      provider: "local",
    },
  },
});
