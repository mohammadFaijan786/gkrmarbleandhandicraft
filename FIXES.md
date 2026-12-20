# Fixes in this version

## 1. Popup + in-page enquiry form: typed text was invisible  (most serious)
The popup is cream, but the form fields were styled for a dark background (ivory text on cream).
Fixed in: src/components/ui/FormField.jsx, src/components/enquiry/EnquiryForm.jsx
Also: "Back" / "Close" buttons were ivory-on-cream (now outline-dark), error text is now a dark red that passes contrast
(new token --color-error-700 appended to src/styles/index.css).

## 2. Sections with light-theme text on a dark background (dark brown on dark brown)
EnquirySection, the two Home product sections and the Stores section kept tone="dark/deep" after their text was changed
to light-theme colours. Now tone="paper"/"light".
Fixed in: src/components/sections/{EnquirySection,ProductShowcase,StoresSection}.jsx, src/pages/Home.jsx

## 3. Outline buttons invisible on light backgrounds
Button variant="outline" is for dark surfaces. Home hero ("Design Your Temple"), Home "View projects", store
"Get directions", popup "Back"/"Close" now use "outline-dark".
Fixed in: src/pages/Home.jsx, src/components/cards/StoreCard.jsx, src/components/enquiry/EnquiryForm.jsx

## 4. Home 3D hero threw an error on every frame
HeroScene.jsx: pointer.current.lerp(...) was called on a ref instead of the vector. Pointer parallax and the gold-dust
mouse effect never worked. Fixed in src/components/three/HeroScene.jsx.

## 5. Page weight: Home 13.6 MB, About 12.4 MB
Raw 2+ MB PNG photos. Now WebP copies: Home 1.9 MB, About 1.4 MB. Paths updated in src/config/content.js, about.js.

## 6. Smaller things
- Lint: 0 errors now (was 1, MarbleScene.jsx mutated a hook value during render).
- Footer headings: gold on dark brown was 4.15:1, now gold-300 (passes 4.5:1).
- Process page step numerals were too faint (1.5:1), now solid gold.
- Collections: sort dropdown had no accessible name on mobile; product list lacked an h2 (heading order).

## Verified
Lint clean, build passes, 10 routes x 3 screen sizes: 0 axe-core violations (WCAG A/AA), no console errors,
no broken images, no horizontal scroll. Popup form checked in every state (empty, errors, step 2, success).
Only remaining console line: "THREE.Clock deprecated", which comes from the react-three-fiber library itself.

## Still needs YOUR data (not code bugs)
- src/config/site.js: phone is +91 00000 00000, email and address are placeholders (shown in top bar + footer).
- Stores ("City one" / "City two"), prices ("Price on request"), product ratings/reviews and the 12 products are placeholders.
- Pages Projects, Experience Centre, Journal, Contact are still placeholders.
- src/config/processPage.js and products.js hold draft copy: confirm every promise is true for GKR.
