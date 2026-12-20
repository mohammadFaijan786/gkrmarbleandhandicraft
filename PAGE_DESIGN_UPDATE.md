# GKR page design update

## Completed pages
- `/projects`: six image-backed design examples, category filtering, project details modal, prefilled design enquiries.
- `/experience-centre`: six-stop interactive photographic gallery, thumbnail selection, previous/next controls, enlarged view, consultation CTA, and location cards when verified store information is added.
- `/journal`: featured guide, six full original articles, category filters and accessible article reading dialogs.
- `/contact`: dedicated enquiry form, consultation information, call/WhatsApp/email links when real details are configured, and navigation to collections/process. Duplicate footer-top form disabled on this route.

The existing cream/espresso/gold colour palette, fonts, components, navbar, footer and routes were reused. Animations include the existing page-hero entrance and GSAP scroll reveals, staggered grid entry, image hover scaling and animated gallery changes. Reduced-motion settings are respected by the existing global CSS and GSAP hook.

Reference: https://www.tilakstonearts.com/ — used for portfolio, guided experience, informational content and consultation-led structure. No competitor images, business data or copied wording were imported.

## Run on Windows
The original Windows node_modules are included, except the generated `.vite` cache. Use Node.js 22.12+ (or newer supported LTS). Open a terminal in the `gkr-marble` folder:

```sh
npm run dev
```

If dependencies need reinstalling, run `npm ci` first. On another operating system, remove the included `node_modules` and run `npm ci` to obtain the native packages for your platform. For a production build use `npm run build`.

## Before launching
- `src/config/editorial.js`: project titles/descriptions are design examples based on supplied photos; add confirmed installation details and cities when available.
- `src/config/site.js` and `src/config/content.js`: replace the original placeholder contact details and store records with verified phone, email, addresses, opening hours, map links and showroom photography. The Experience Centre page avoids presenting placeholder store locations. The existing home and global header/footer still use their original configuration.
- The interactive gallery is a photo tour, not a real 360-degree or 3D showroom tour. Real panorama or 3D assets are needed for that.
- Connect the existing enquiry form to the actual backend via `VITE_API_URL` (POST `/api/enquiries`). Until then, the form validates but does not transmit enquiries. The preview now makes that clear rather than reporting false success.
- The original shop/catalogue and other existing sections retain their original sample content and assets; review all of their TODOs before launching.

## Verification
Changed files passed ESLint. Babel JSX parsing, new image paths and Lucide icon exports were checked. A Vite production build was attempted, but could not run in this Linux environment because the supplied node_modules contain Windows-only native bindings, and npm registry access was unavailable. A browser/runtime visual test could not be completed here.
