# osamafayyaz.dev

Personal portfolio of Osama Fayyaz, Senior AI & Full-Stack Engineer, live at [osamafayyaz.dev](https://osamafayyaz.dev). A static [Astro](https://astro.build) site on Cloudflare Workers (free plan), with a small Worker endpoint for the contact form.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ locally
```

Requires Node 22 or newer.

## Where to edit things

| What | File |
| --- | --- |
| Name, title, intro, email, social links, availability | `src/data/site.ts` |
| Your photo | add `public/osama.jpg` (portrait, about 800×1000) and set `photo: "/osama.jpg"` in `src/data/site.ts` |
| Contact form | `worker/index.js` handles `POST /api/contact`; settings in `wrangler.jsonc` |
| Light/dark colors | the two token blocks at the top of `src/styles/global.css` (light is the default) |
| Projects (Qualifly and future ones) | `projects` in `src/data/site.ts` |
| Experience (drawn as a commit graph) and tool tiles | `experience` and `stack` in `src/data/site.ts`; tile logos use [Simple Icons](https://simpleicons.org) slugs |
| Resume | replace `public/Osama-Fayyaz-Resume.pdf` (keep the name) |
| Blog posts | markdown files in `src/content/writing/`; set `draft: false` to publish |
| Interview Notes page | `src/pages/notes/index.astro` |
| Social preview image | `public/og.png` (1200×630) |


## Deploy to Cloudflare (free)

1. Push this folder to a public GitHub repo, e.g. `osamafayyaz78/portfolio`.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**, pick the repo.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`, which serves `dist/` as static assets).
4. Every push to `main` now redeploys; pull requests get preview URLs.

## Connect the custom domain

1. Buy the domain. Cloudflare Registrar sells at cost with no markup, and the DNS is then already in the same account. Any registrar works; point its nameservers to Cloudflare.
2. In the Worker: **Settings → Domains & Routes → Add → Custom domain**, enter `osamafayyaz.dev`, then add `www` as well. HTTPS certificates are issued automatically.
3. Update `site` in `astro.config.mjs`, `url` in `src/data/site.ts` and the sitemap line in `public/robots.txt` to the real domain.

Cloudflare's UI changes often; if a menu name differs, check the current Workers custom-domain docs.

## Contact form

The form posts to `/api/contact`, handled by the Worker in `worker/index.js`. Each message:

1. must come from the site's own pages (Origin check),
2. is limited to 3 per visitor per minute (Workers rate limiting),
3. is validated (`worker/contact.js`, tested with `npm test`), with a hidden honeypot field for bots,
4. must pass Cloudflare Turnstile, checked on the server,
5. is emailed as plain text to `CONTACT_TO` through Cloudflare Email Routing, with Reply-To set to the visitor.

Setup it relies on:

- Email Routing enabled on osamafayyaz.dev, with `CONTACT_TO` verified under Destination addresses.
- `TURNSTILE_SECRET` set as a secret in the Worker's Settings, Variables and Secrets. Never commit it.
- The public Turnstile site key in `src/data/site.ts`.
