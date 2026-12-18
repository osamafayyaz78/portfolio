# osamafayyaz.dev

Personal portfolio of Osama Fayyaz, Senior AI & Full-Stack Engineer, live at **[osamafayyaz.dev](https://osamafayyaz.dev)**.

A static [Astro](https://astro.build) site served by a Cloudflare Worker on the free plan. The only server-side code is a small endpoint for the contact form.

## How it's built

| Part | What it does |
| --- | --- |
| Astro (`src/`) | Builds every page to static HTML in `dist/`, with light and dark themes, a sitemap and `/llms.txt` |
| Cloudflare Worker (`worker/`) | Serves `dist/` as static assets and handles `POST /api/contact` |
| Cloudflare Turnstile | Invisible spam check on the contact form, verified on the server |
| Cloudflare Email Routing | Delivers contact messages to a verified inbox |
| Cloudflare Workers Builds | Builds and deploys on every push to `main` |

## Hosting and deployment

- **Domain:** `osamafayyaz.dev` (registered at Spaceship, DNS on Cloudflare). `www.osamafayyaz.dev` serves the same site.
- **Deploys:** every push to `main` runs `npm run build` then `npx wrangler deploy`. Other branches get preview URLs.
- **Config:** `wrangler.jsonc` defines the Worker, its static assets, the email binding, the rate limiter and non-secret variables.
- **Secret:** `TURNSTILE_SECRET` is stored as an encrypted secret under the Worker's **Settings → Runtime variables and secrets**. It is never committed. Plain variables set in the dashboard are reset on each deploy, so it must stay a **Secret**.

## Contact form

The form posts to `/api/contact`, handled by `worker/index.js`. Each message:

1. must come from the site's own pages (Origin check),
2. is limited to 3 per visitor per minute (Workers rate limiting),
3. is validated (`worker/contact.js`), with a hidden honeypot field for bots,
4. must pass Cloudflare Turnstile, checked on the server,
5. is emailed as plain text to `CONTACT_TO` through Email Routing, with Reply-To set to the visitor.

The browser built into automation tools can't pass Turnstile, so test the form from a normal browser.

## Updating content

| What | Where |
| --- | --- |
| Name, title, intro, email, links, availability | `src/data/site.ts` |
| Photo | `public/osama.jpg` |
| Projects | `projects` in `src/data/site.ts` |
| Experience (commit graph) and tool tiles | `experience` and `stack` in `src/data/site.ts`; logos use [Simple Icons](https://simpleicons.org) slugs |
| Resume | replace `public/Osama-Fayyaz-Resume.pdf`, keeping the file name |
| Blog posts | markdown in `src/content/writing/`; set `draft: false` to publish |
| Interview Notes page | `src/pages/notes/index.astro` |
| Colors and fonts | token blocks at the top of `src/styles/global.css` |
| Social preview image | `public/og.png` (1200×630) |

Push to `main` and the change is live within about a minute.

## Run it locally

Requires Node 22 or newer.

```bash
npm install
npm run dev        # site at http://localhost:4321 (no contact endpoint)
npm test           # unit tests for the contact form checks
npm run cf:dev     # build, then run the full Worker locally with wrangler
```
