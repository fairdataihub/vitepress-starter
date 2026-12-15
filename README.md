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
   open http://localhost:5173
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

## Deployment

The build output is a static site, so any static host can serve `docs/.vitepress/dist`. The host needs to support [clean URLs](https://vitepress.dev/guide/routing#generating-clean-url), or set `cleanUrls` to `false` in the config.

The [Dockerfile](Dockerfile) builds the site and serves it with nginx on port 3000:

```bash
docker build -t vitepress-starter .
docker run --rm -p 3000:3000 vitepress-starter
```
