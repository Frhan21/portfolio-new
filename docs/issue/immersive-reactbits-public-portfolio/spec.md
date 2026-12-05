# Immersive ReactBits public portfolio

Status: ready-for-agent

## Problem Statement

The existing public portfolio repeats rigid centered sections and similar cards. The owner wants a more expressive developer identity while preserving the orange/slate brand, existing assets, data and functionality.

## Solution

An original Vercel-inspired precision / ArtCraft-inspired creative portfolio with locally adapted free ReactBits components, one optional hero WebGL scene, and responsive content-first layouts across all public portfolio routes.

## User Stories

1. As a visitor, I can immediately identify the developer and open their work or CV.
2. As a visitor, I see rotating role text without losing the original profile headline.
3. As a visitor, I can read the bio and use social links beside an interactive profile card.
4. As a visitor, I can explore capabilities through accessible folder controls.
5. As a visitor, I can filter projects and open detail, demo and source links.
6. As a visitor, I can read a project case study rendered from existing Lexical JSON.
7. As a visitor, I can browse certificates using touch, keyboard and explicit carousel controls.
8. As a visitor, I can read experience dates, companies and descriptions on every viewport.
9. As a visitor, I can navigate paginated public listings.
10. As a visitor, I can use FAQ and contact through a keyboard.
11. As a mobile visitor, I get a deliberate single-column composition without overflow or hover-only information.
12. As a reduced-motion visitor, all content remains readable without WebGL or spatial animation.
13. As a visitor with unsupported WebGL, I receive an intentional static fallback.
14. As a visitor, I can use either light or dark mode without unreadable surfaces.
15. As the owner, existing database content, routes and admin behavior remain unchanged.

## Implementation Decisions

- Preserve orange #FE7743, slate/navy, existing Poppins typography and real assets.
- Public-only semantic tokens isolate the redesign from dashboard/auth.
- Reinterpret Vercel layout discipline and ArtCraft creative framing, not their copy or assets.
- Use free ReactBits source adapted locally; retain attribution and license notices. Verify availability upstream.
- Rotating Text hero, True Focus about, Profile Card portrait, Folder capabilities, Flex Carousel certificates.
- Three.js/React Three Fiber scene is client-only and lazy, bounded to hero, paused offscreen, with adaptive DPR and a static fallback.
- DOM/Motion handles other depth effects. Reduced motion and coarse pointer disable inappropriate spatial effects.
- Preserve profile data, project/category filtering, pagination, certificate destinations, CV behavior, SEO metadata and pure JSON Lexical rendering.
- No fabricated claims, metrics or experience. Existing factual copy is preserved.
- Responsive compositions checked at phone, tablet and desktop widths, including long content and touch controls.

## Testing Decisions

Approved seam: Vitest motion/capability policy behavior, existing full test suite once at completion, lint, TypeScript and production build. Browser smoke tests cover desktop/mobile, both themes, navigation/filter/pagination/carousel/FAQ/contact, reduced motion and fallback. Tests assert external behavior rather than animation implementation details.

## Out of Scope

Database/schema/API changes, dashboard redesign, new generated assets, Pro subscriptions, commit/push/deploy.

## Further Notes

User confirmed scope, assets, themes, dependencies, test seam and five vertical tickets. Each slice includes its visible integration and verification. No automatic commit. Browser or infrastructure blockers must be reported honestly.
