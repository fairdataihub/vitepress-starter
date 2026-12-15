# Markdown Examples

VitePress extends standard Markdown. See the [full list of extensions](https://vitepress.dev/guide/markdown).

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

## Vue in Markdown

Pages are compiled as Vue components, so expressions work: 1 + 1 = {{ 1 + 1 }}
