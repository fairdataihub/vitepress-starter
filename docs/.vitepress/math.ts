import katexModule from "@vscode/markdown-it-katex";
import type { MarkdownOptions } from "vitepress";

type MarkdownPlugin = NonNullable<MarkdownOptions["config"]>;

// The plugin is CommonJS, so Node puts its default export one level deeper.
// The cast also bridges the different markdown-it types VitePress bundles.
const katexExports = katexModule as unknown as MarkdownPlugin & {
  default?: MarkdownPlugin;
};
const katexPlugin = katexExports.default ?? katexExports;

/**
 * Renders $inline$ and $$block$$ equations with KaTeX at build time.
 */
export const mathMarkdown: MarkdownPlugin = (md) => {
  katexPlugin(md);

  for (const rule of ["math_inline", "math_block"]) {
    const render = md.renderer.rules[rule]!;

    // v-pre so {{ }} in an equation isn't compiled as a Vue expression
    md.renderer.rules[rule] = (...args) =>
      render(...args).replace(/^<\w+/, "$& v-pre");
  }
};
