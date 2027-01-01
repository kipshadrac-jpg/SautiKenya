# Sauti Kenya

**The Voice of Kenya** — an independent Kenyan digital newsroom for stories, explainers and data-led reporting.

## Features

- Responsive public news site with topic filters and article reading view.
- Private newsroom at `/admin`, protected by the `SAUTI_ADMIN_PASSWORD` environment secret.
- Block-based editorial studio: paragraphs, headings, quotes, statistics, charts, images, lists, timelines, tables, callouts and methodology notes.
- Public article renderer that displays the same structured blocks created in the editor, with compatibility for legacy paragraph stories.
- Kenyan news RSS headline aggregation with fallback links.
- Progressive Web App manifest, install prompt, icons and service-worker offline shell.

## Run locally

Requires Node.js 18 or newer.

```bash
npm start
```

Open `http://localhost:8080`. Set `SAUTI_ADMIN_PASSWORD` before using `/admin`.

## Deployment and security

- Keep `SAUTI_ADMIN_PASSWORD` in the hosting provider's secret manager; never commit it.
- Runtime article data is stored under `data/` and is intentionally ignored by Git.
- Use HTTPS in production for service-worker registration and PWA installation.
- Review sources, figures, image rights, captions and methodology before publishing. The editor formats supplied data; it does not independently verify it.

## Project structure

- `server.js` — Node HTTP server, RSS aggregation and protected newsroom API.
- `public/` — public website, newsroom UI, article block renderer, styles and PWA assets.
