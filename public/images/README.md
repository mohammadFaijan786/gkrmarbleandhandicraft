# Images

Drop images here. File names are referenced from `src/config/content.js`.
Missing files show a placeholder, so nothing breaks while you add them.

Cards (4:5 portrait, about 1200x1500). `-hover` is the image shown on hover:
- pooja-small.jpg / pooja-small-hover.jpg, pooja-medium*, pooja-large*, pooja-grand*
- temple-3ft.jpg / temple-3ft-hover.jpg, temple-4ft*, temple-5ft*, temple-6ft*

Stores (4:3 landscape, about 1600x1200): store-1.jpg, store-2.jpg

Enquiry section and popup (portrait, about 1200x1500): enquiry.jpg

Use .jpg or .webp under about 300 KB each. Compress before adding.

## Collections and product pages
Right now every product reuses your own photos through optimized copies in `public/images/shop/`
(`photo-1.webp` to `photo-6.webp`, 900x1125, about 100-200 KB each). The originals in `public/images/` are untouched.
Page art: `shop/hero.webp`, `shop/custom-promo.webp`, `shop/cta-band.webp`, `shop/explore-banner.webp`.

When you have real photos per product:
1. Add `public/images/products/<slug>-1.jpg` to `-5.jpg` (portrait 4:5, about 900x1125, under 200 KB each).
   `-1` is the card image, `-2` is the hover image, all five show in the gallery.
2. In `src/config/products.js` set `USE_PLACEHOLDER_PHOTOS = false`.
Slugs: premium-marble-temple, royal-marble-temple, designer-mandir, stone-wall-panel, luxury-marble-temple,
modern-mandir, stone-decor-panel, elegant-temple, marble-mandir, classic-jain-mandir, carved-jali-panel, marble-ganesh-murti

Compress before adding. Original phone PNGs are 2+ MB each, which is far too heavy for a 9-card page.

## Process page (`public/images/process/`)
Optimized crops of your own photos: `hero.webp`, and `step-1.webp` to `step-5.webp` plus `step-N-hover.webp` for each step
(900x675, 4:3). These are stand-ins. Real workshop photos work far better here (artists carving, polishing, packing, installing):
drop new files with the SAME names to replace them, or change the paths in `src/config/processPage.js`.
Only use photos you own or have a licence for. A stock photo passed off as GKR's workshop misleads customers.

## Optimized photos (important for speed)
`IMG_xxxx.webp` files sit next to your original `IMG_xxxx.PNG/.jpeg` (also inside `about/`). The site now uses the .webp files
(26 MB of originals became 2.5 MB). The originals are NOT referenced any more. Keep them as masters, but move them out of
`public/` before you deploy (for example to a `source-images/` folder), otherwise they are uploaded to the server for nothing.
For every new photo: export as WebP, long edge 1800px max, quality about 80, under 300 KB.
