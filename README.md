# AG Portfolio Web

Experimental portfolio for Adityaraj Gupta, focused on engineering, research and innovation.

## Development

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Visit http://127.0.0.1:5173. Production validation: `npm run build`.

`npm run dev` previews full animation even when Windows requests reduced motion.
Run `npm run build` followed by `npm run preview` to test the production site's response to system motion preferences.

## Project status

Sprint 01 visual prototype. Not yet production content-approved. See `docs/SPRINT-01.md`.

## Portrait

The homepage and About page share the Portrait component
defined in `src/Home.tsx`.

The approved portrait is stored at `public/site/portrait.webp`
and served at `/portrait.webp`.

Recommended image dimensions are 960 × 1200 pixels,
using WebP format with personal metadata removed.

## Deployment

Cloudflare deployment is planned; no Cloudflare credentials or deployment configuration are required for local development.

## License

All rights reserved. No open-source license has been granted.
