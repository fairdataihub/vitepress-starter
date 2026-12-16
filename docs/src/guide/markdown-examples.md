---
description: Examples of the Markdown features available on this site, including tables, code groups, containers, math equations and Mermaid diagrams.
---

# Markdown Examples

VitePress extends standard Markdown. See the [full list of extensions](https://vitepress.dev/guide/markdown).

## Frontmatter

[YAML frontmatter](https://jekyllrb.com/docs/front-matter/) is supported out of the box:

```yaml
---
title: Blogging Like a Hacker
lang: en-US
---
```

This data will be available to the rest of the page, along with all custom and theming components.

For more details, see [Frontmatter](https://vitepress.dev/guide/frontmatter).

## GitHub-style tables

**Input**

```md
| Tables        |      Are      |  Cool |
| ------------- | :-----------: | ----: |
| col 3 is      | right-aligned | $1600 |
| col 2 is      |   centered    |   $12 |
| zebra stripes |   are neat    |    $1 |
```

**Output**

| Tables        |      Are      |  Cool |
| ------------- | :-----------: | ----: |
| col 3 is      | right-aligned | $1600 |
| col 2 is      |   centered    |   $12 |
| zebra stripes |   are neat    |    $1 |

## Code blocks

Code is syntax highlighted, and individual lines can be emphasized:

```ts{2}
export function greet(name: string) {
  return `Hello, ${name}!`;
}
```

## Code groups

::: code-group

```bash [pnpm]
pnpm dev
```

```bash [npm]
npm run dev
```

:::

## Custom containers

::: tip
This is a tip.
:::

::: warning
This is a warning.
:::

::: details Click to expand
This is a details block.
:::

## Mermaid diagrams

Code blocks marked `mermaid` are drawn as [Mermaid](https://mermaid.js.org) diagrams:

```mermaid
flowchart LR
  A[Write Markdown] --> B{Build passes?}
  B -->|Yes| C[Deploy]
  B -->|No| A
```

```mermaid
sequenceDiagram
  Reader->>Site: Open page
  Site-->>Reader: "Static HTML" & {{ diagrams }}
```

## Math equations

Equations are written in LaTeX and drawn with [KaTeX](https://katex.org). Use `$` for inline math and `$$` for a block.

**Input**

```md
The roots of $ax^2 + bx + c = 0$ are:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$
```

**Output**

The roots of $ax^2 + bx + c = 0$ are:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

To write a literal dollar sign that could be mistaken for math, escape it: `\$`.

## Vue in Markdown

Pages are compiled as Vue components, so expressions work: 1 + 1 = {{ 1 + 1 }}
