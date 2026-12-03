# anikcb.github.io

Personal portfolio for Anik Chakraborty: M.Sc. Web and Data Science student, former software engineer, ICPC competitor and robotics builder.

Built with React and Vite. Animated effects (TextPressure, Dither, CountUp, PixelCard, StarBorder, LogoLoop) are adapted from [React Bits](https://reactbits.dev).

## Editing content

All text, links, projects and contest results live in `src/data.js`. Styles are in `src/styles.css`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.
In the repository's **Settings → Pages**, **Source** must be set to **GitHub Actions**.
