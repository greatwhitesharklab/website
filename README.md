# greatwhitesharklab/website

Source for [greatwhitesharklab.com](https://greatwhitesharklab.com) — the Great White Shark Lab site: AI-native tools and honest research. Built with [VitePress](https://vitepress.dev), bilingual: English at `/`, 简体中文 at `/zh/`.

## Develop

Requires Node.js 20 (`.nvmrc`).

```bash
npm install
npm run docs:dev      # local dev server
npm run docs:build    # static build → .vitepress/dist
npm run docs:preview  # preview the production build
```

## Structure

| Path | Purpose |
| --- | --- |
| `index.md`, `about.md`, `projects.md` | English pages |
| `zh/` | Simplified Chinese pages (`/zh/`) |
| `.vitepress/config.mts` | Site, locales, nav, local search |
| `.vitepress/theme/` | Site footer, browser-language redirect |
| `public/` | Static assets served at `/` |

The browser-language redirect lives in `.vitepress/theme/locale.ts`: a visitor whose `navigator.language` starts with `zh` and who has no stored choice (`localStorage["gwsl-lang"]`) is sent to the matching `/zh/` page. Clicking a language link stores the choice and disables the automatic redirect.

## Cloudflare Pages

Connect this repository in Cloudflare Pages with:

| Setting | Value |
| --- | --- |
| Repository | `greatwhitesharklab/website` |
| Production branch | `main` |
| Build command | `npm run docs:build` |
| Build output directory | `.vitepress/dist` |
| Environment variable | `NODE_VERSION=20` |

- **Custom domains**: add `greatwhitesharklab.com` to the Pages project. Cloudflare DNS handles the apex with automatic CNAME flattening + TLS. Add `www.greatwhitesharklab.com` as a second custom domain.
- **www → apex**: Cloudflare Pages does not redirect `www` to the apex automatically. Add a Cloudflare Redirect Rule: `www.greatwhitesharklab.com/*` → `https://greatwhitesharklab.com/$1` (301).
- **No `CNAME` file**: Cloudflare manages custom-domain DNS/TLS; do not add one to the repo.
- **PR previews**: enable preview deployments on the Pages project; non-production branches get preview URLs, production is `main` only.
