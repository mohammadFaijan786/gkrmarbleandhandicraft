# Collections + Product Detail: what was added to your project

## New files (nothing of yours is overwritten by these)
src/config/products.js            product data, categories, prices (PLACEHOLDER, see TODOs inside)
src/lib/products.js               filter / sort / URL-param logic
src/hooks/useProductFilters.js    filters kept in the URL (?category=…&sort=…)
src/hooks/useWishlist.js          wishlist in localStorage
src/hooks/useDialogBehavior.js    focus trap / Esc / scroll lock (used by the mobile filter drawer)
src/components/ui/PageHero.jsx, Breadcrumbs.jsx, Pagination.jsx, Rating.jsx
src/components/shop/*             14 shop components (cards, filters, gallery, tabs, …)
src/pages/ProductDetail.jsx       route /collections/:slug
public/images/shop/*.webp         optimized copies of your photos

## Replaced
src/pages/Collections.jsx         was a placeholder

## Small patches to your existing files (each one is a few lines)
src/app/router.jsx                + route 'collections/:slug'
src/config/site.js                + getPageByPath(); collections page gets showEnquirySection: false
src/components/layout/MainLayout.jsx   enquiry section can be hidden per page (default: shown, so all your pages are unchanged)
src/components/ui/Section.jsx     + spacing "none"
src/styles/index.css              appended: animate-rise / animate-pop keyframes + price slider CSS (your tokens untouched)
src/components/enquiry/EnquiryProvider.jsx   + openWith(prefill), fresh form on every open
src/components/enquiry/EnquiryModal.jsx      passes prefill/session to the form
src/components/enquiry/EnquiryForm.jsx       accepts prefill
src/components/ui/HoverImageCard.jsx         stopped passing a `tone` prop that leaked into the DOM

## NOT touched, but you should fix (they are in your own code)
src/components/three/HeroScene.jsx:93   pointer.current.lerp(...) throws every frame (see message)
src/components/three/MarbleScene.jsx:14 lint error: texture.colorSpace modified on a hook value
