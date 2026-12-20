<<<<<<< HEAD
# GKR Marble & Handicraft: frontend foundation

React 19 + Vite + Tailwind v4 + React Router 7 + GSAP/ScrollTrigger + Framer Motion + R3F/Drei.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Structure
```
src/
  app/          App, router (lazy routes), RouteError
  components/
    ui/         Button, Container, Section, SectionHeading
    layout/     Navbar, Footer, Logo, MainLayout, ScrollToTop
    three/      SceneCanvas (shared R3F shell), MarbleScene (smoke test)
    dev/        FoundationPreview (TEMPORARY, delete when building Home)
  config/site.js  Site details (TODO placeholders) + the 8 pages (single source for nav, footer, meta)
  hooks/        usePageMeta, useScrollReveal
  lib/          gsap.js (plugin registration), cn.js
  pages/        8 pages + NotFound (PagePlaceholder until designed)
  styles/index.css  Design tokens (@theme): colours, fonts, type scale
```

## Rules
- Import GSAP only from `@/lib/gsap`.
- Colours/fonts/type scale live only in `styles/index.css`.
- Gold text on ivory fails contrast. Use `text-gold-700` there.
- Load three.js scenes with `React.lazy` so the initial bundle stays small.
- Scroll reveal is opt-in: add `data-reveal` and call `useScrollReveal(ref)`.
=======
# gkrmarbleandhandicraft
>>>>>>> b5ee0dd27803c54080680ecf278b2057b99a4984
