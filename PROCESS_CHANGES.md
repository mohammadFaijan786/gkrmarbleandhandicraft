# Process page: what was added

## New files
src/config/processPage.js                    all copy: hero, 5 steps, "keep ready" cards, FAQ (DRAFT, see TODO inside)
src/hooks/useProcessTimeline.js              GSAP: spine fills on scroll, step badges light up, copy/photo reveals
src/components/process/ProcessTimeline.jsx   zig-zag timeline (single column on mobile)
src/components/process/ProcessReady.jsx      "keep these ready for your first call" cards
src/components/process/ProcessFaq.jsx        accessible one-open-at-a-time accordion
public/images/process/*.webp                 11 optimized crops of your own photos

## Replaced
src/pages/Process.jsx                        was a placeholder

## Not touched
No shared file was changed this time. The page reuses PageHero, HoverImageCard, OrnateHeading, Section,
useScrollReveal and the global enquiry section, which are already in your project.

## Heads-up (your own code, not changed)
src/components/sections/EnquirySection.jsx   uses tone="dark" but the description is text-espresso-600, so it is
                                             dark brown on dark brown on EVERY page. Pick one: make the section light, or
                                             make the description text-stone-300.
