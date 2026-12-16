# Use Vite React SPA with Static Prerendering for Curtain Transitions

**Status:** accepted

After comp approval, we will build the production portfolio with Vite, React 19, TypeScript, Tailwind CSS v4, Lenis, GSAP/Motion, a lightweight client router, and build-time static HTML prerendering deployed to Cloudflare Workers Static Assets.

## Considered Options

- **Vite + React 19 SPA + static prerendering (chosen)**: Gives deterministic control over custom exit/enter colored Curtain Transitions, spring-driven Project Deck physics, and Lenis/GSAP scroll lifecycle while outputting prerendered HTML per route for zero-runtime Cloudflare Workers Static Assets hosting (matching `vip-training-academia`).
- **Next.js App Router**: Server-first route transitions fight custom full-screen exit curtains with held tilted title cards and add server-router complexity unnecessary for a 3-route static portfolio.
- **Astro + View Transitions API**: Great for content sites, but provides less deterministic control over stateful spring card-deck interactions and synchronized exit/enter curtain choreography across routes.

## Consequences

- Every public route (`/`, `/work/dito`, `/work/vip-training`) must be enumerated in the build-time prerender script so direct loads receive complete HTML and SEO metadata.
- Zero Worker CPU runtime overhead at request time on Cloudflare's free tier; adding backend forms or dynamic CMS routes later would require introducing a Worker API or server runtime.
