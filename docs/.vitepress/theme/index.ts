// https://vitepress.dev/guide/custom-theme
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import VersionSwitcher from "@viteplus/versions/components/version-switcher.component.vue";
import { installVersionFallback } from "@viteplus/versions/fallback";
import MermaidDiagram from "./components/MermaidDiagram.vue";
import "katex/dist/katex.min.css";
import "./custom.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router, siteData }) {
    app.component("MermaidDiagram", MermaidDiagram);
    app.component("VersionSwitcher", VersionSwitcher);
    installVersionFallback(router, siteData);
  },
} satisfies Theme;
