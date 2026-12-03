# Mcmillon Walton — Portfolio

A responsive, single-page software engineering portfolio inspired by the visual
direction of the supplied reference site, with original layout, copy, and
branding.

## Personalize it

Open `app/page.tsx` to update:

- the Play Store app descriptions, links, and outcomes;
- the Zomato / District experience details and impact metrics;
- the skills with any additional technologies you want to highlight;
- the contact email, LinkedIn, and GitHub links if they ever change;
- `public/mcmillon-walton.jpg` if you want to replace the current portrait;
- `public/og.png` if you want to replace the social sharing preview.

Site title and search description live in `app/layout.tsx`. Colors, spacing,
and responsive styles live in `app/globals.css`.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify a production build

```bash
npm test
```

## Publish at mcmillon-w.github.io

Create a new public GitHub repository named exactly `Mcmillon-W.github.io`, then
push this project to it:

```bash
git init
git add .
git commit -m "Build Mcmillon Walton portfolio"
git branch -M main
git remote add origin https://github.com/Mcmillon-W/Mcmillon-W.github.io.git
git push -u origin main
```

In the repository on GitHub, open **Settings → Pages** and choose **GitHub
Actions** under **Build and deployment → Source**. The included workflow builds
the static portfolio and publishes it automatically. When the workflow is
green, the site is available at `https://mcmillon-w.github.io/`.

Every later push to `main` republishes the site automatically.

## Optional Cloudflare Workers deployment

The original server build remains available. To deploy that version instead,
sign in with `npx wrangler login` and run `npm run deploy`.
