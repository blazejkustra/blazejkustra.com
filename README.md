# blazejkustra.com

Personal site of Błażej Kustra — DevRel at Software Mansion, working on Argent.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Blog posts as markdown files in `content/posts/` (gray-matter + react-markdown)
- Static export served by Cloudflare Workers static assets
- A small Worker (`worker/`) for the page view counters, stored in D1

## Development

```bash
npm install
npm run dev
```

## Content

- **Projects** — edit `lib/projects.ts`; graphics live in `public/projects/` (1200×600, 2:1)
- **Blog** — add a `.md` file to `content/posts/` with `title`, `date`, `description` (and optional `canonical`) frontmatter

## Deploy

```bash
npm run deploy
```

This builds the static export into `out/` and publishes it with the Worker described in `wrangler.jsonc`. Page requests are served as static files; only `/api/views/*` and `.mp4` files (for the byte ranges Safari needs) run code. The site fits the Workers Free plan.

To run the built site locally, put any `VIEWS_SALT=...` in `.dev.vars`, then:

```bash
npm run build
npx wrangler d1 migrations apply DB --local
npm start
```

In production `VIEWS_SALT` is a Worker secret, set with `npx wrangler secret put VIEWS_SALT`.
