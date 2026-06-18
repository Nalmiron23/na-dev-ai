# Nicolás Almirón — Portfolio

React 18 + TypeScript + Vite + Tailwind + Framer Motion. Deploys to Firebase Hosting.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Assets

Place these in `public/` before building:

- `public/logo.png` — neural-network head logo (also used as favicon + OG image).
- `public/Nicolas_CV.pdf` — downloadable CV linked from `/experience` and the navbar.

If `Nicolas_CV.pdf` is missing the link 404s — the rest of the site still works.

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Deploy to Firebase Hosting

One-time, from the repo root:

```bash
npm install -g firebase-tools         # if needed
firebase login
firebase use <your-project-id>        # or: firebase init hosting
```

`firebase.json` is already configured with SPA rewrites (`** → /index.html`) and cache headers, and points at `dist/`.

Every deploy — **always scope it**, never run a bare `firebase deploy`:

```bash
npm run build
npm run deploy        # = firebase deploy --only hosting
```

## Structure

```
src/
  components/   FadeIn, Magnet, GradientHeading, Buttons, Navbar,
                MobileDrawer, Footer, Marquee, StickyCard,
                ScrollRevealText, LiteYouTube
  sections/     Hero, About, Capabilities, Showcase, BeyondCode,
                Motorsport, Contact
  pages/        Home, Experience
  main.tsx      Router (/, /experience)
  index.css     Tailwind + brand tokens
```

## Notes

- Contact is a `mailto:` link. To accept submissions, swap in Formspree or a Firebase Function (see `src/sections/Contact.tsx`).
- The Motorsport video gallery uses a lite-facade YouTube embed — the iframe only loads on click.
- Reduced motion is respected: the magnet effect and heavy scroll transforms back off when `prefers-reduced-motion: reduce` is set.
