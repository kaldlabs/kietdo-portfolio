# Do Ly Anh Kiet (Kiet Do) — AI Engineer Portfolio

Personal portfolio & curated technical showcase of **Do Ly Anh Kiet**, AI Engineer specializing in **LLM agents**, **grounded hybrid RAG**, **degraded-document OCR**, and **multilingual NLP** (*IEEE Access* Q1, 2026).

**Live Site:** [https://kaldlabs.github.io/kietdo-portfolio/](https://kaldlabs.github.io/kietdo-portfolio/)

---

## Highlights & Interactive Features

- **Generative Art & Parallax Architecture:** Custom WebGL Fluid Silk shader hero (`FluidSilkCanvas`) with three live palettes, interactive Ink Flow attractor field (`InkFlowCanvas`), cursor ink trail, Lissajous signature seal, and differential parallax layers (`HeroParallaxStage` / `ParallaxLayer`).
- **Dual Theme System:** Porcelain Daylight (`#FAFAFC`) and Velvet Dark (`#06060A`) powered by `next-themes` and Tailwind CSS v4 design tokens in unified `Plus Jakarta Sans`.
- **Curated Works Exhibition & Command Palette:** Category-filtered project gallery (`LLM & Agents`, `Vision & OCR`, `NLP Research`, `Infrastructure`), technical inspection drawer with Prev/Next navigation, and `⌘K` Quick Navigation (`CommandPalette`).
- **Static Export Ready:** Built for zero-cost hosting on GitHub Pages (`output: "export"`, subpath-safe `assetPath`, `force-static` OG image, `.nojekyll`).

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Export), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Motion, Vaul Drawer, Tabler Icons
- **Graphics:** Custom WebGL2 / GLSL fragment shaders, HTML5 2D Canvas, SVG Lissajous curves

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Static Export Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Production static output is generated in `out/` with `basePath: "/kietdo-portfolio"` and can be published to the `gh-pages` branch via `npm run deploy`.
