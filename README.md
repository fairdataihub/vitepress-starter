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

Pages are Markdown files in [docs](docs). Site settings, including the navigation and sidebar, are in [docs/.vitepress/config.ts](docs/.vitepress/config.ts), and theme changes go in [docs/.vitepress/theme](docs/.vitepress/theme).

| Command          | What it does                                          |
| ---------------- | ----------------------------------------------------- |
| `pnpm dev`       | Start the development server                          |
| `pnpm build`     | Build the site to `docs/.vitepress/dist`              |
| `pnpm preview`   | Serve the built site locally                          |
| `pnpm lint`      | Check code with oxlint and formatting with oxfmt      |
| `pnpm lint:fix`  | Fix lint problems where possible and format all files |
| `pnpm typecheck` | Type check the VitePress config and theme             |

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
