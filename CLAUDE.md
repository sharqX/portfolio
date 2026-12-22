# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio: a static Gridsome (Vue 2) site styled with Tailwind 3, served in production from Docker behind an nginx reverse proxy on EC2. Forked from jbhv12/portfolio. There are no tests or linter.

## Commands

Package manager is **yarn** (`yarn.lock`); Node 22 (`.node-version`).

- `yarn develop` — dev server with hot reload (GraphQL explorer via `yarn explore`)
- `yarn build` — static build into `dist/`
- `yarn previews [name]` — recapture the company-website screenshots in `static/previews/` used by the hover cards in the Experience section (uses the locally installed Chrome; check the images before committing). Sites are listed in `scripts/capture-previews.mjs`.
- `docker-compose up` — runs the published `thesharqx/portfolio:latest` image plus nginx (ports 80/443); note it pulls from Docker Hub rather than building locally. The README's `localhost:8080` is the app container's internal port, which compose only `expose`s.

The Dockerfile sets `NODE_OPTIONS=--openssl-legacy-provider` for the build (Gridsome 0.7 / old webpack on modern Node). If running `yarn build` locally on Node 17+ fails with an OpenSSL error, set that variable.

## Architecture

- **Gridsome app** (`gridsome.config.js`): only plugin is `gridsome-plugin-tailwindcss2` (config in `tailwind.config.js`, entry CSS `src/assets/css/main.css`). `gridsome.server.js` is empty boilerplate — no data sources/GraphQL collections are used; content lives directly in Vue pages.
- `src/main.js` registers the default layout (`Layout`) and `AppIcon` (FontAwesome) as global components. **FontAwesome icons must be added to `library.add(...)` in `main.js`** before use in templates.
- Pages: `src/pages/` (`Index.vue`, `404.vue`). Design is a "spec sheet" (paper/ink, 1px rules, one orange signal colour); the shared styles are in `src/assets/css/main.css`, and fonts load from Google Fonts in `src/layouts/Default.vue`.
- Local `yarn build` can fail on `sharp` (old native module, no prebuilt for modern Node); the Docker build is the reliable path.

## Deployment

Push to `main` triggers `.github/workflows/deploy.yml`: build multi-stage Docker image (node build → `serve -s dist -l 8080` on alpine) → push to Docker Hub → scp `docker-compose.yaml` to EC2 → over SSH, write `nginx.conf` from the `NGINX_CONF` secret (base64), then `docker compose` stop/rm/pull/up.

Gotchas:
- The `nginx.conf` in the repo is not what runs in production; the deployed one comes from the `NGINX_CONF` GitHub secret, so edit the secret too when changing it.
- `docker-compose.yaml` is synced to EC2 on every deploy; don't add host bind mounts for `dist` (a past bug where host mounts shadowed the image's baked-in `dist`).
- TLS certs live in `certbot/` (mounted into nginx); the certbot service in compose is commented out and run manually.
