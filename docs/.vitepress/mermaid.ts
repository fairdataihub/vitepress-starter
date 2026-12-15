import type { MarkdownOptions } from "vitepress";

/**
 * Turns ```mermaid code blocks into <MermaidDiagram> components.
 * All other code blocks keep the default VitePress rendering.
 */
export const mermaidMarkdown: NonNullable<MarkdownOptions["config"]> = (md) => {
  const defaultFence = md.renderer.rules.fence!;

  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx];

    if (token.info.trim().split(/\s+/)[0] !== "mermaid") {
      return defaultFence(tokens, idx, options, env, self);
    }

    // Encoded so quotes, newlines and {{ }} survive Vue's template compiler
    return `<MermaidDiagram code="${encodeURIComponent(token.content)}" />\n`;
  };
};
