# Grace Community Church — Website

A modern, static church website built with **React**, **Vite**, and **Tailwind CSS**. Optimized for production builds and easy hosting on any static host (Netlify, Vercel, GitHub Pages, S3, etc.).

## Features

- Single-page layout with smooth scroll navigation
- Responsive design (mobile-first)
- Custom theme: navy, cream, and gold palette with Cormorant Garamond + DM Sans
- Sections: Hero, About, Services, Events, Contact
- Production build outputs minified static assets to `dist/`

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Runs the app at [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
```

Output is in the `dist/` folder. Deploy the contents of `dist/` to your static host. For SPA-style routing, configure your host to serve `index.html` for all routes (e.g. Netlify/Vercel do this by default with a single `index.html`).

## Preview production build locally

```bash
npm run preview
```

## Dependencies (stable & secure)

- All dependencies use **exact versions** (no `^` or `~`) for reproducible installs and to avoid unexpected breaking changes.
- **React 18.3.1** (current stable), **Vite 5.4.x** (LTS-friendly), **Tailwind CSS 3.4.x**, and **PostCSS** are well-maintained, widely used packages.
- Run `npm audit` (or `npm run audit`) to check for known vulnerabilities and fix them when possible.

## Customization

- **Content**: Edit copy and event/service details in the components under `src/components/`.
- **Theme**: Colors and fonts are defined in `tailwind.config.js` and `src/index.css`.
- **Images**: Replace Unsplash URLs in `Hero.jsx` and `About.jsx` with your own assets (place in `public/` and reference as `/your-image.jpg`).
