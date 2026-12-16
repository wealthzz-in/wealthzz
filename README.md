# Wealthzz • Future

## Review

Open dist/index.html or dist/explore.html in a browser. No internet connection or development environment is required. The static bundle is also suitable for hosting from a subdirectory. The separate gifting prototype is unchanged.

- index.html — product-led demo. The hero cycles through six occasions (naming ceremony, first birthday, Eid, Diwali, Christmas, first day of school) and builds the balance one blessing at a time. Pause or jump with the bar under the phone.
- family.html — family photography opening.
- letter.html — interactive invitation opening.
- explore.html — compare all three.
- parents.html, givers.html, how-it-works.html — invitation and family views.
- investments.html — change the gift amount, drag allocation sliders, rotate the objects.
- abroad.html — sample currency conversions.
- story.html, security.html, partners.html, faq.html, waitlist.html, terms.html, privacy.html, disclaimer.html — supporting pages.

## Source

Use Node 22 and npm. From this directory run npm ci, npm run build, then npm run preview. The preview server binds to http://127.0.0.1:4173 by default. It serves precompressed static assets locally. Use dist for offline review or static hosting.

The route list and server-rendered components are in site.tsx. Draft FAQs and policies live in content.ts. Next.js exports the pages to out. publish.cjs creates dist, removing unused hydration scripts because all current interactions are plain browser JS. If you introduce stateful React components, revisit this step. Edit public/style.css and public/run.js for layout and interactions, and public/gold.js for the one WebGL object. GSAP, ScrollTrigger and Lenis (smooth scrolling, wide screens only) load with every page. Pinned scroll scenes: A year of blessings (sideways), the handover (age 6 to 18) and Follow one ₹2,101 (receipt, passbook, split, lock). They pin only above 760px (960px for Follow); narrower screens get static, swipeable layouts. The 3D scene loads near the investments section and renders only on demand. Motion can be disabled in the footer. Mobile begins in the completed gift state and replays on request.

## Scope

An illustrative marketing site. All amounts, currency conversions, family images and account views are examples. The family photos are AI-generated. The child timeline assumes ₹10,000 in blessings each year from 6 through 17. The year of blessings and the hero occasions use example names and amounts. There is no return forecast or live payment flow.

Partner enquiries and waitlist signup are browser-only previews. Contact information is not saved or submitted. Replace with approved services and notices before collecting personal data. Confirm account, hardship, handover, currency, partner and compliance arrangements before public use. The legal copy is draft text, not an approved policy. Supply founder materials if a named biography is wanted.

## Review checklist

Test the gift replay, changes to the invitation, different relatives, an allocation totalling 100%, age 18 (₹1,20,000), all device views, the currency selector, filters and forms. Check keyboard focus, reduced motion, narrow widths, no WebGL, and scroll to and from the 3D section. Resource and Lighthouse results depend on hardware, browser, compression and caching.

## GitHub Pages

The built site is committed in docs/ and served by GitHub Pages from the main branch, /docs folder. After changing the source, run npm run build, then replace docs/ with the new dist/ (keep docs/.nojekyll) and push.

