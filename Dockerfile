# Build stage
FROM node:26.15.0-alpine AS builder

# Install pnpm (Node 25+ no longer ships corepack)
RUN npm install -g pnpm@12

WORKDIR /app

# Copy only necessary files for dependency installation
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

# Copy source files and build
COPY . .

# Public address of the site, for the sitemap, canonical links and sharing tags
ARG SITE_URL
RUN pnpm run build

# Production stage: static files served by nginx as a non-root user
FROM nginxinc/nginx-unprivileged:1.31.7-alpine

LABEL maintainer="FAIR Data Innovations Hub <contact@fairdataihub.org>" \
  description="This is a VitePress starter template for the FAIR Data Innovations Hub."

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/docs/.vitepress/dist /usr/share/nginx/html

EXPOSE 3000
