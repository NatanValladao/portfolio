# Portfolio Design Specification

**Subject:** Natan Valladão — Front-End Developer & Web Designer
**Target Audience:** Digital agencies and product teams
**Language:** English-only (Brazilian `pt-BR` project interfaces preserved inside printed screenshots with English Case Study framing)
**Canonical Terms:** See [GLOSSARY.md](../GLOSSARY.md)
**Architecture Decision:** See [ADR-0001](./adr/0001-vite-react-spa-prerender-for-curtain-transitions.md)

---

## 1. Positioning & Privacy Boundaries

- **Positioning:** Front-End Developer & Web Designer who builds tactile, physical-feeling web experiences where monumental typography meets spring physics and clean production code.
- **Public Contact & Links:**
  - Email (ASCII): `natan.valladao@gmail.com`
  - LinkedIn: `https://www.linkedin.com/in/natan-motta-valladao/`
  - GitHub: `https://github.com/NatanValladao`
  - Dito Live: `https://natanvalladao.com.br` (moving to dedicated domain; portfolio hosted separately)
  - Resume: `/resume.pdf` (placeholder action in comp until final PDF is placed)
  - Timezone: `America/Sao_Paulo` (`BRT`, live clock in header & About)
- **Strict Bio & Employer Privacy:**
  - Never name `Prefeitura Municipal de Bom Jardim`, `Cultura Inglesa`, or `Wynncraft` publicly.
  - Frame experience accurately around founding `Dito`, 2 years of full-time remote collaboration on an international English-speaking team, independent web design & front-end engineering, and English teaching + technical translation (engineering & law).
- **Honest Project Framing:**
  - `Dito` — **Live Product · Founder** (`natanvalladao.com.br`).
  - `VIP Training Academia` — **Spec Pitch · Editorial Concept** (production-ready pitch site using local royalty-free studio photography, honest about pitch status).

---

## 2. Unified Visual System

### Palette
| Token | Value | Role |
|---|---|---|
| `--bg-page` | `#FFFFFF` | Pure gallery canvas |
| `--bg-subtle` | `#F5F5F3` | Quiet neutral surface for inputs & quote notes |
| `--hairline` | `#E5E5E2` | Crisp `1px` dividers & print borders |
| `--ink-primary` | `#111111` | Single primary ink (text, buttons, dark workbench, floating pill, monogram) |
| `--ink-muted` | `#666664` | Secondary labels & metadata |
| `--accent` | `#2A9D6F` | Editorial Emerald — single brand accent (monogram dot, active nav dot, hover accent, pill ring) |
| `--card-dito` | `#2A9D6F` | `Dito` deck card & curtain (`#FFFFFF` ink) |
| `--card-vip` | `#C83742` | `VIP Training` deck card & curtain (`#FFFFFF` ink) |
| `--card-craft` | `#2E5BD8` | `Craft` deck card & curtain (`#FFFFFF` ink) |
| `--card-exp` | `#DFA82A` | `Experience` deck card & curtain (`#111111` ink) |
| `--card-about` | `#6B53C8` | `About` deck card & curtain (`#FFFFFF` ink) |

### Single-Family Grotesque Typography
- **Primary & Only Family:** `Bricolage Grotesque` (`400, 500, 600`, `tabular-nums` for times/years) — used across display, UI, labels, and body copy.
- **Two-Register Contrast (`.title-setup`):** `400` weight in `--ink-muted` pairs with `600` weight in `--ink-primary` on the Homepage hero (`Web design, / built to ship.`) and `Dito mentoring` case study title.
- **Brand-Dot Punctuation (`.title-dot`):** Sentence-ending display headlines (`Home`, `Experience`, `About`) close with an emerald `#2A9D6F` period echoing the `N•` BrandMark.
- **Zero-Noise Copy Rule:** No middots (`·`), no double slashes (`//`), no decorative pills, no parenthetical section fluff (`(Introduction)`, `(What I built)`), and no gratuitous numerical indices.

---

## 3. Physics & Motion Art Direction

- **Motion Personality (Professional Tactile Studio / 12 Principles):** Fast, intentional UI transitions using authoritative `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` on chrome and restrained `~4%` overshoot `--ease-spring: cubic-bezier(0.22, 1.18, 0.36, 1)` strictly on physical tactile settles; volume-preserving `~1.8%` squash-and-stretch on printer rollers and `~1.6%` paper landing plops.
- **Choreographed Hero-Card + Particle Page Transition:** Clicking an on-screen card triggers a subtle `55ms` anticipation dip before the card arcs and enlarges cleanly to viewport center while a radial brand-color flood and straight-ahead HTML5 Canvas particles expand outward behind it; navigating without an on-screen card (navbar/menu) sweeps a preview card along a side-entry arc from off-screen with wake particles before the color flood expands. Route commits seamlessly beneath the flood (`zero flicker`).
- **Stacked-to-Scattered Physics Deck:** 5 navigation cards rest tightly piled at center, then fan outward on hover in a `24ms` cascade into 5 bounded, per-hover randomized slot targets driven at 60fps by `Matter.js` (`frictionAir: 0.16`, controlled overshoot), forwarding their `DOMRect` into page transitions. Mobile supports a clean `Deal cards` / `Stack cards` text control.
- **Scrolljacked 2-Column Overlapping Paper Photo Printer:** Desktop Case Study pages (`/work/dito` and `/work/vip-training`, `>=1024px`, motion allowed) use a clean 2-column split (omitting the left sidebar) and lock to a `100svh` viewport (`window.scrollY === 0`) via a fast virtual-proxy `Lenis` scrolljacker (`lerp: 0.24`). Each scroll trigger executes a subtle `55ms` squash-press and `100ms` recoil (`data-kick` / `data-spit`) while spitting enlarged photo prints (`320–430px`) into a `Matter.js` overlapping desk bed (`gravity.y = 0.68`, `frictionAir = 0.044`, micro-settle + `40ms` shadow follow-through, wall collision only so sheets overlap like paper without pushing apart), with hover peek, drag-to-top toss, and Lightbox zoom (mobile `<1024px` and reduced-motion fall back to native scroll).
- **Curves & Accessibility:**
  - `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-spring: cubic-bezier(0.22, 1.18, 0.36, 1)`, `--ease-exit: cubic-bezier(0.7, 0, 0.84, 0)`, `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`, `--ease-sheet: cubic-bezier(0.22, 1, 0.36, 1)`.
  - Zero `transition: all`, zero `scale(0)` entrances; `:active { transform: scale(0.97); }`; hover transforms gated inside `@media (hover: hover) and (pointer: fine)`; full `prefers-reduced-motion` support.
