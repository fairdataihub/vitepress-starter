import { defineConfig } from "vitepress";
import { mathMarkdown } from "./math";
import { mermaidMarkdown } from "./mermaid";
import { seo } from "./seo";

const { vite: seoVite, ...seoConfig } = seo();

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "VitePress Starter",
  description: "A VitePress starter template",
  lang: "en-US",

  cleanUrls: true,

  head: [["link", { rel: "icon", href: "/favicon.ico" }]],

  ...seoConfig,

  markdown: {
    config(md) {
      mathMarkdown(md);
      mermaidMarkdown(md);
    },
  },

  vite: {
    ...seoVite,
    // Pre-bundle so the dev server doesn't reload on the first diagram
    optimizeDeps: { include: ["mermaid"] },
    // Mermaid's lazy-loaded chunks are larger than Vite's 500 kB default
    build: { chunkSizeWarningLimit: 2000 },
  },

  // https://vitepress.dev/reference/default-theme-config
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Guide", link: "/guide/getting-started" },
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
