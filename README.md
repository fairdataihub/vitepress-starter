# VitePress Starter

A documentation site template built with [VitePress](https://vitepress.dev).

## Getting started

### Prerequisites/Dependencies

You will need the following installed on your system:

- mise
- Node.js (via mise)
- pnpm (via mise)

### Setup

1. Clone the repository

   ```bash
   git clone https://github.com/fairdataihub/vitepress-starter.git
   ```

2. Install the dependencies

   ```bash
   mise trust # only needed if you are using mise on this project for the first time
   mise install
   pnpm install
   ```

3. Start the development server

   ```bash
   pnpm dev
   ```

4. Open the site in your browser

   ```bash
   open http://localhost:3000
   ```

## Development

Pages are Markdown files in [docs/src](docs/src). Site settings, including the navigation and sidebar, are in [docs/.vitepress/config.ts](docs/.vitepress/config.ts), and theme changes go in [docs/.vitepress/theme](docs/.vitepress/theme).

| Command          | What it does                                          |
| ---------------- | ----------------------------------------------------- |
| `pnpm dev`       | Start the development server                          |
| `pnpm build`     | Build the site to `docs/.vitepress/dist`              |
| `pnpm preview`   | Serve the built site locally                          |
| `pnpm lint`      | Check code with oxlint and formatting with oxfmt      |
| `pnpm lint:fix`  | Fix lint problems where possible and format all files |
| `pnpm typecheck` | Type check the VitePress config and theme             |

## Versions

The site is versioned with [@viteplus/versions](https://viteplus.github.io/versions/). Every page has its version in its URL, such as `/v1.x/guide/getting-started`. Addresses without a version, such as `/guide/getting-started`, redirect to the latest version in the browser.

- [docs/src](docs/src) holds the version you are working on. Its name is `versionsConfig.current` in [docs/.vitepress/config.ts](docs/.vitepress/config.ts).
- Each folder in [docs/archive](docs/archive) is an older version, named after the folder.

To start a new version, for example `v2.x`:

1. Copy the current pages to the archive:

   ```bash
   cp -R docs/src docs/archive/v1.x
   ```

2. Set `current` to `"v2.x"` in the config.

The version switcher appears in the navigation once there is more than one version. All versions share the same navigation and sidebar unless you [set them per version](https://viteplus.github.io/versions/v3.2.x/guide/config/sidebar.html).

To keep `v1.x` as the default while you write `v2.x`, also set `latest: "v1.x"`.

### If you don't need versions

Either set `current` to `"latest"` in the config, so that addresses start with `/latest/` and never need to change, or remove the plugin to have no version in them at all:

1. Move everything in `docs/src` up to `docs`, then delete `docs/src` and `docs/archive`.
2. In [docs/.vitepress/config.ts](docs/.vitepress/config.ts), use `defineConfig` from `vitepress` instead of `defineVersionedConfig`, and delete `versionsConfig` and the `VersionSwitcher` nav item.
3. In [docs/.vitepress/theme/index.ts](docs/.vitepress/theme/index.ts), delete the `VersionSwitcher` and `installVersionFallback` lines.
4. In [docs/.vitepress/seo.ts](docs/.vitepress/seo.ts), delete the lines that work out `canonical`, and use `url` for the canonical link.
5. Run `pnpm remove @viteplus/versions`.

## SEO

Set `SITE_URL` to the public address of the site when building:

```bash
SITE_URL=https://docs.example.com pnpm build
```

You can also copy [.env.example](.env.example) to `.env` and set it there. Docker builds ignore `.env`, so pass it as a build argument instead.

With `SITE_URL` set, the build adds a sitemap, `robots.txt`, canonical links and social sharing tags. Without it, they are left out.

- Give each page its own `description` in its frontmatter.
- Replace [docs/public/og-image.png](docs/public/og-image.png), the image shown when a page is shared, with your own at 1200x630 pixels.

## Deployment

The build output is a static site, so any static host can serve `docs/.vitepress/dist`. The host needs to support [clean URLs](https://vitepress.dev/guide/routing#generating-clean-url), or set `cleanUrls` to `false` in the config.

The [Dockerfile](Dockerfile) builds the site and serves it with nginx on port 3000:

```bash
docker build --build-arg SITE_URL=https://docs.example.com -t vitepress-starter .
docker run --rm -p 3000:3000 vitepress-starter
```
