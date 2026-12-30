# yuuraid.github.io

## Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Actions build & Pages deploy (main branch)
├── public/
│   ├── assets/icon.png            # Shared org icon
│   ├── projects/born4yuu/media/   # Pre-optimized WebP/JPG/PNG media for Born4Yuu
│   ├── projects/pacyuu/           # Pac-Yuu Giveaway landing assets (sprites, logo, OG)
│   └── socials/                   # Existing static /socials/ page
├── scripts/
│   └── optimize-born4yuu-assets.py # Local media optimizer (reads git-ignored raw assets)
└── src/
    ├── pages/
    │   ├── index.astro            # Root landing page (/)
    │   ├── 404.astro              # Fallback 404 page
    │   ├── projects/born4yuu/     # Born4Yuu routes (ID default + /en/)
    │   └── projects/pacyuu/       # Pac-Yuu Giveaway routes (ID default + /en/)
    ├── projects/born4yuu/         # Born4Yuu components, data, i18n, styles, helpers
    └── projects/pacyuu/           # Pac-Yuu Giveaway components, data, i18n, styles
```

## Local Development

Requires Node.js `>= 22.23.4`.

```sh
npm ci
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # serves built dist/ locally
```

## Deployment

Pushes to `main` automatically run `.github/workflows/deploy.yml` and publish `dist/` to GitHub Pages (`Settings -> Pages -> Source: GitHub Actions`).

Raw high-resolution assets (PDFs, 4K PNGs) stay out of git via `.gitignore`. To regenerate optimized Born4Yuu media locally after updating raw originals in `src/projects/born4yuu/assets/`:

```sh
python scripts/optimize-born4yuu-assets.py
```
