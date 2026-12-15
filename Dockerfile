# Build stage
FROM node:22.24.0-alpine AS builder

# Enable corepack and install pnpm
RUN corepack enable && corepack prepare pnpm@12 --activate

WORKDIR /app

# Copy only necessary files for dependency installation
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

RUN pnpm install --frozen-lockfile

# Copy source files and build
COPY . .
RUN pnpm run build

# Production stage: static files served by nginx as a non-root user
FROM nginxinc/nginx-unprivileged:stable-alpine

LABEL maintainer="FAIR Data Innovations Hub <contact@fairdataihub.org>" \
  description="This is a VitePress starter template for the FAIR Data Innovations Hub."

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/docs/.vitepress/dist /usr/share/nginx/html

EXPOSE 3000
