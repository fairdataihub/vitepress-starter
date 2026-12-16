---
description: How to add pages to this documentation site and customize its navigation, styles and components.
---

# Getting Started

This page is a placeholder. Edit `docs/src/guide/getting-started.md` to replace it.

## Adding a page

1. Create a Markdown file in `docs/src`, such as `docs/src/guide/my-page.md`. Its path becomes its URL, after the version: `/v1.x/guide/my-page`.
2. Add a `description` to its frontmatter. Search engines and link previews show it.
3. Add it to `sidebar` in `docs/.vitepress/config.ts`.

Leave the version out of links, as in `/guide/my-page`. They open the page in the version the reader is on.

## Customizing the site

| What                               | Where                              |
| ---------------------------------- | ---------------------------------- |
| Title, navigation, sidebar, search | `docs/.vitepress/config.ts`        |
| Versions                           | `docs/.vitepress/config.ts`        |
| Colors and other styles            | `docs/.vitepress/theme/custom.css` |
| Custom components and layouts      | `docs/.vitepress/theme/index.ts`   |
| Images and other static files      | `docs/public`                      |
| Image shown when a page is shared  | `docs/public/og-image.png`         |
