# Natan Valladão — Portfolio

Front-end developer and web designer portfolio showcasing tactile physics interactions, design systems, and static production architecture.

## Stack

- **UI & Build**: React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Physics & Motion**: Matter.js, GSAP, Lenis smooth/scrolljacked virtual scroll
- **Testing & Prerendering**: Vitest, Testing Library, build-time static route prerendering
- **Deployment Target**: Cloudflare Workers Static Assets (`wrangler.jsonc`)

## Commands

```bash
npm install
npm run dev        # local dev server
npm run typecheck  # tsc --noEmit
npm test           # vitest suite
npm run build      # typecheck + client bundle + SSR prerender to ./dist
```

## Highlights

- **Stacked-to-Scattered Card Deck**: Matter.js spring deck resting stacked and spreading organically on hover/deal.
- **Scrolljacked Photo Printer**: Virtual-proxy Lenis scrolljacking on desktop case studies (`/work/dito`, `/work/vip-training`) that ejects overlapping photo-paper screenshots with pointer drag and Lightbox inspection.
- **Dual-Entry Hero Card Transition**: GSAP pose-to-pose card expansion and canvas particle wake/burst transitioning cleanly across prerendered routes.
