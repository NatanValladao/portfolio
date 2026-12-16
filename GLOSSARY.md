# Portfolio

Canonical domain vocabulary for Natan Valladão's agency-targeted web development and design portfolio.

## Language

**Portfolio**:
Natan Valladão's English-only gallery showcase positioning him for agencies as a Front-End Developer & Web Designer who builds physical-feeling digital objects, design systems, and fast production interfaces.
_Avoid_: CV site, personal blog, freelance agency

**Card Deck**:
The 5-card homepage navigation stack (`01 Dito`, `02 VIP Training`, `03 Craft & Stack`, `04 Experience`, `05 About`) that rests tightly stacked and spreads into a randomized physics-driven scatter on hover.
_Avoid_: Carousel, grid, project shelf

**Flagship Case Study**:
An editorial breakdown of a real shipped or pitched project (`Dito` or `VIP Training Academia`), presented via a sticky Photo Printer alongside project metadata.
_Avoid_: Portfolio item, gallery card, demo

**Photo Printer**:
A hardware-inspired Braun/Dieter Rams photo printer in Flagship Case Studies that locks the desktop viewport (`100svh`, `window.scrollY === 0`) and uses a virtual-proxy `Lenis` scrolljacker to spit screenshot cards sequentially into a live `Matter.js` physics gravity/collision bed with lightbox zoom (falling back to native scroll on mobile `<1024px` and reduced motion).
_Avoid_: Polaroid wire, media carousel, slider

**Tilted Sheet Menu**:
The inner-page `-2.5deg` physical page rotation over a dark `#0C181C` workbench backdrop triggered by `Menu ▪` (omitted on Homepage where the Card Deck handles navigation).
_Avoid_: Hamburger dropdown, modal popup

**Curtain Transition**:
A full-screen card-colored wipe displaying a tilted white preview card (`#3DBE8B` Jade for Dito, `#D62839` Crimson for VIP Training, `#3668D6` Cobalt for Craft, `#ECC041` Ochre for Experience, `#B896F6` Violet for About, `#0C181C` Petrol-Ink for Home) connecting routes.
_Avoid_: Loader, spinner, fade

**Floating Pill**:
The persistent bottom-centered dark capsule cycling between Resume download and one-click email copy (`natan.valladao@gmail.com`).
_Avoid_: Sticky footer, chat widget

**Comp**:
A zero-build static HTML/CSS/JS visual prototype approved in browser before production SPA scaffolding.
_Avoid_: Wireframe, final app

**Pitch Concept**:
Honest label for `VIP Training Academia`, a complete production-ready editorial redesign built as a local sales pitch rather than a commissioned launch.
_Avoid_: Fake client, live client
