# Naomi’s portfolio

This redesign keeps the existing Astro 5 project, integrations, public assets, résumé, and blog routes. No runtime dependencies were added. The homepage uses Astro components and native CSS/TypeScript; it does not hydrate React.

## Run locally

```sh
npm install
npm run dev
```

Open the Local URL printed by Astro (normally http://localhost:4321).

```sh
npm run build
npm run preview
```

The repository does not currently configure a lint or Astro type-check script.

## Edit the portfolio

- `src/data/portfolio.ts`: contact links, résumé, current-role focus areas, earlier experience, metrics, projects, screenshots, toolkit, and education. Facts come from the previous homepage and résumé, with the full-time Avalon role and graduation updated from the redesign brief.
- `src/components/portfolio/`: page sections, reusable shapes, section labels, navigation, and footer. Introductory and editorial copy lives in its section component.
- `src/styles/tokens.css`: colors, fonts, page spacing, float duration, settling duration, and reveal timing.
- `src/styles/portfolio.css`: layouts, responsive recomposition, shape appearance, hover states, and reduced-motion styles.
- `src/scripts/portfolio.ts`: `motionSettings` controls pointer strength, drag limits, touch drag limits, and reveal threshold. Individual `InteractiveShape` props set shape, color, size, rotation, delay, parallax depth, float intensity, dragging, and pointer behavior (`drift`, `repel`, `tilt`, `orbit`). Composition styles are in the graphic compositions block in `portfolio.css`.
- `public/`: original project media, portrait, résumé, and fonts. The portrait is optimized by Astro during builds; its original file is preserved.

The three hero shapes support bounded dragging and settle back to their composition on release; tapping rotates them. Each `data-interaction` region batches its pointer updates into one animation frame. Starbursts repel, arches tilt, flowers orbit, and project images respond at different depths. The wordmark interaction also responds to keyboard focus. SVG ink paths draw when entering the viewport and redraw on hover. Touch scrolling remains available; the browser may cancel a drag when it recognizes a vertical scroll. Reduced-motion disables decorative movement and dragging. Ambient CSS animations pause when off screen or when the tab is hidden. Core content is visible without JavaScript. Project galleries use native keyboard-accessible disclosures. The old `#projects` and `#skills` anchors remain supported; `/about` redirects to the new biography.

## Media and hosting details

Avalon product media is intentionally reserved for approved assets. Replace the clearly labeled note in `Projects.astro` when approved screenshots or a public case study are available. No proprietary UI has been fabricated. No individual project repository or live-demo URLs existed in the supplied site/résumé, so none were invented.

The résumé PDF is preserved as supplied; its text still reflects the earlier student/co-op status. Replace `public/Resume'26.pdf` with an updated résumé when ready. The email is the address in that PDF.

`astro.config.mjs` still contains the pre-existing `site: 'https://example.com'`. Set this to the real deployment URL before publishing so sitemap URLs are correct. This work changes the local repository and does not create or publish a hosted Site.

## Validation

The original site and redesigned site both build. Astro’s existing dependency warning about unused imports in `@astrojs/internal-helpers/remote` is upstream and also appeared before the redesign. The expressive visual pass builds and its motion script passes standalone strict TypeScript checking. DOM simulation verified pointer behaviors, one-frame batching, bounded mouse/touch dragging, cancellation, tap rotation, image response, reduced-motion switching, keyboard wordmark behavior, navigation state, decorative semantics, local links, and image files. These checks do not render a layout. Browser launch was declined earlier, and the dev-server launch was declined for the follow-up pass. Desktop/tablet/mobile layout, measured horizontal overflow, and visual timing still need a browser review.


## Earworm feature

Earworm is the first and largest selected project, with team credit, Naomi’s frontend contribution, and an upcoming iOS/Android release followed by a website. Launch wording comes from Naomi’s October 2026 update; no store, TestFlight, or website URLs were invented.

`src/components/portfolio/EarwormFeature.astro` contains the lead project layout. The new screenshots shared in chat were visible but not exposed as filesystem assets. For that reason the page explicitly labels existing shots as an earlier build. Save the real current screenshots to the paths documented in `public/earworm/README.md` to automatically enable the current-build composition and accessible screen picker. Without JavaScript, all current screens remain visible. The older images are preserved in a disclosure gallery.


## Résumé and attribution

Both Trip Tailor and Earworm are team projects. Trip Tailor’s role is primarily frontend development with JavaScript, React, and CSS. Earworm’s role is primarily cross-platform frontend development in Flutter, including Firebase integration, with occasional full-stack contributions confirmed by Naomi. Project scope and individual contributions are displayed separately. Earlier Bell and Avalon co-op descriptions, dates, and metrics are grounded in the supplied résumé. The full-time Avalon role and Earworm release plans come from Naomi’s newer updates and remain on the site even though the older résumé PDF does not yet contain them.

## Scroll chapters

Chapter markers (`data-chapter`) share a gradually interpolated page background. Earworm and Trip Tailor now have separate markers inside Selected Work. `src/scripts/chapter-motion.ts` owns chapter colors, the focus line, mobile movement scale, scroll parallax limits, and the abstract assembly progression. `src/styles/chapters.css` owns the layered chapter compositions, module shapes, project motifs, skill chips, and mobile/reduced-motion fallbacks.

- Native scrolling remains intact. There is no scroll interception, horizontal navigation, or added pinned runway.
- The Avalon visual in `AvalonWorkstation.astro` uses an illustrated desk and a fictional monitor interface. Toolbar, tabs, panels, buttons, viewport, and menu primitives align as the scene crosses the viewport. A stable, unpinned origin anchors the calculations while the compact workstation sticks within its role column on desktop.
- Geometry is cached and refreshed on resize, chapter layout changes, font readiness, and native disclosure toggles. Scroll events request one frame; normal scroll frames read cached geometry and write only decorative transforms, the atmosphere color, and assembly progress. Ambient work pauses off screen or in a hidden tab.
- The period beside the wordmark is an accessible button for a brief decorative reaction; the name remains a separate back-to-top link.
- Earworm uses pink, concentric record forms, and repeating rhythm bars. Trip Tailor uses yellow with an abstract route. Screenshots are untouched.
- Skills remain semantic lists with restrained hover responses. They have no ratings or progress indicators.
- Without JavaScript, all professional content remains available and the assembly displays its final organized form. Reduced motion disables scroll choreography, ambient animation, and dragging; mobile reduces parallax and removes sticky positioning.

Validation for this pass: build and strict TypeScript checks pass. DOM simulation checks pointer/drag behavior, the screen picker, chapter tone changes, assembly progression, cached layout behavior, resize invalidation, reduced-motion switching, links, and assets. The requested Astro/Chrome visual run was declined at the permission step, so actual desktop/mobile rendering, measured overflow, and browser performance remain unverified.


## About illustration and copy

The About quote/callout and its styles were removed. The section now uses two factual paragraphs and a small code-native illustrated studio in `src/components/portfolio/AboutDiorama.astro`. It is decorative scenery, not a representation of Naomi’s actual apartment or additional biography claims. Lamp, oven light, watercolor-stroke, and monitor-view buttons work with keyboard and touch. Mobile uses separated labeled controls; controls are hidden without JavaScript. `src/scripts/about-diorama.ts` owns these local toggles; `src/styles/about-diorama.css` owns layout and reduced-motion styles. No images or animation dependencies were added.


## Miniature worlds — Phase 1

The first phase of the new brief replaces the abstract Avalon 2×3 grid with a compact software workstation. `src/components/portfolio/AvalonWorkstation.astro` composes the SVG desk and reusable `illustration/MiniMonitor.astro`, `MiniLamp.astro`, `MiniKeyboard.astro`, and `MiniMouse.astro` components. `src/styles/workstation.css` controls the technical illustration language, component assembly, local monitor themes, physical feedback, and mobile recomposition. `src/scripts/workstation.ts` owns the five native button actions. Existing `chapter-motion.ts` supplies scroll assembly progress, with no extra pinned scroll distance.

Lamp state, monitor light/dark mode, viewport fill, and mouse selection remain local to the illustration. Keyboard presses release after 240 ms and reset when the tab is hidden. With JavaScript disabled, the complete illustration is static and its controls stay disabled. Reduced motion preserves local state changes and shows aligned components. The monitor is described to assistive technology as a fictional interface; no Avalon product design is reproduced or claimed. The former grid and its visible captions have been removed.

Copy cleanup covers About, the hero supporting text and CTA, experience, project disclosures, contact, and illustration captions. The original quote stays removed. Résumé facts and team attribution are preserved.

Verification: build and strict TypeScript checks pass; 95 DOM interaction, state, scroll, accessibility-structure, asset, and link checks pass. These checks do not render a layout. Earlier local server/browser permissions were declined, so no further browser launch was attempted for this phase; visual desktop/mobile QA and measured overflow remain pending.

The subsequent color-world pass implements the Earworm listening setup, Trip Tailor travel scene, expanded Newfoundland About room, and connecting transition motifs described below. Visual browser QA remains pending.


## Color worlds and remaining miniature scenes

`src/styles/worlds.css` integrates the section palettes with the illustrations. Shared accent colors are in `tokens.css`; scroll backdrop stops and transition timing are in `chapter-motion.ts`. The backdrop holds the current tone before blending toward the next within a viewport-sized boundary window. This anticipates the next scene and avoids full-width rectangular color bands. Organic local washes preserve the moods without JavaScript and under reduced motion.

- **About:** sage/forest, warm wooden surfaces, Atlantic blue. `AboutDiorama.astro` now includes a stylized Harbour Breton-inspired fishing harbour (not a map or literal depiction), a baking kitchen, watercolor table, wine detail, coding desk, and personal Harbour Breton credit. Oven and paint buttons replace the earlier room’s record-player control. The boat drifts slowly on desktop; steam appears only with the oven light. Secondary ambient movement is removed on mobile.
- **Avalon:** warm neutral/olive with terracotta and yellow. The lamp also warms the desk surface and monitor edge; the fictional workstation UI stays local.
- **Earworm:** the palette comes from repository assets, not a random dusty-pink theme. Approximate JPEG color sampling found magenta around `#d80090` in `public/Earworm.jpg`, purple around `#5020a0` in `MainFeed.jpg`, near-black UI surfaces around `#101018`, and action magenta around `#d80070` in `Plus.jpg`. These are approximate asset-derived colors, not claimed official Flutter theme constants; no Flutter theme files exist here. `ListeningScene.astro` uses original abstract record labels, a speaker, headphones, and a reusable lamp. It rotates automatically when visible (except under reduced motion). Its pause/resume button controls silent rotation with gradual acceleration/deceleration and tonearm movement. The record uses a fixed original magenta label; the former color selector has been removed. No audio or copyrighted album art was added.
- **Trip Tailor:** powder/sky/ocean blues with cream, yellow sun, and warm table details. `TravelScene.astro` adds an unfolding map, itinerary primitives, a route-following airplane, mountains/coast, and a reversible postcard. Existing actual product screenshots and frontend/team attribution remain.
- **Contact:** cream/charcoal with returning forest, sky blue, Earworm purple, terracotta, and yellow motifs.

`WorldTransition.astro` supplies the forest-to-technical, cable-to-music, and record-to-sun/route bridges. They have no explanatory captions. `scene-motion.ts` provides one shared visibility/reduced-motion gate for the local animation loops in `listening.ts` and `travel.ts`. The loops use transform writes, pause offscreen or in a hidden tab, and stop scheduling frames once braking/arrival completes. Reduced motion preserves useful button states, while the travel plane shows its destination immediately. Mobile recomposes the map and controls and preserves record-player interaction. No dependencies were added.

This pass passes build, standalone strict TypeScript checking, and DOM/logic checks for local interaction states, motion settling and offscreen cancellation, route arrival, chapter holds/blends, cached geometry, résumé/team content, links, and image files. This is not a rendered-layout or browser-performance measurement; desktop/mobile visual review and measured overflow are still pending under the earlier declined browser/server permissions.


## Project introduction order

Trip Tailor and Earworm now use a shared `project-lead` composition: title, description, contribution, and technologies are alongside the miniature scene and precede the main screenshots in source order. On smaller screens the introduction stacks before the scene and image. Earworm’s team/release facts also precede its screenshots. Its record starts automatically when visible, supports pause/resume, stays still initially under reduced motion, and pauses offscreen. Three tiny white/magenta/purple music symbols move subtly with the record; no record-color choices or audio remain.


## Section transitions and contact links

Section color blends now span up to 1.25 viewports (capped at 85% of the distance between chapter starts), with fractional RGB channels for gradual changes on slow scroll. Background washes fade at both ends; graphic motifs remain crisp. Content reveals begin just before entering the viewport and use a smaller vertical offset. Native scrolling, cached geometry, and reduced-motion behavior are preserved. Contact displays “Email me” as a mailto link rather than writing out the address. LinkedIn, GitHub, and Résumé remain labeled links with wrapping and 44px minimum link height; Résumé also stays in the sticky header. The address remains in the link destination and is not obfuscated.


## Current Earworm screenshots imported

The current-build PNGs were located in Downloads (IMG_9276, IMG_9278, IMG_9281, IMG_9282, IMG_9285, IMG_9287) and visually matched to the images shared in chat. This resolves the earlier missing-assets limitation. Optimized full-resolution WebPs and 720px previews now live in `public/earworm`; the untouched source PNGs remain in Downloads. Charts, discovery feed, and profile appear in the main showcase; the screen browser includes those plus review, quick actions, and settings. Earlier screens remain in the archive. Trip Tailor’s transition retains its blue route and yellow sun, with the record circles removed.


## Personalized header and Avalon desk

The header wordmark reads “Naomi Ann” and retains the interactive period. Navigation, the hero project link, and the section heading consistently use “Projects”; existing anchor URLs are preserved. The header switches to two rows below 720px to accommodate the longer name. Avalon’s miniature uses one large landscape monitor, pink/lavender/yellow/sage/cream keycaps, and a pink wireless vertical mouse with no mouse cable. The monitor retains its interactive fictional technical UI primitives. The temporary three-monitor layout was reverted at Naomi’s request. The Avalon lamp and its lighting effects have been removed at Naomi’s request; the original desk composition is retained with the updated keyboard and mouse.


## Illustrated Avalon focus areas

The current role now follows Naomi’s supplied visual reference: a concise Software Developer introduction and four numbered illustrated areas for Design system, User insight, UI/UX, and Engineering. Native SVGs use the shared olive/yellow/terracotta palette; a restrained olive line, yellow route, and pink wash connect the bottom of the composition. The existing résumé-aligned descriptions are unchanged. Desktop uses two columns; narrower layouts stack the focus areas with readable text beside the illustrations. Hover responses are small and respect reduced motion. The original single-monitor desk remains, with multicolor keycaps and the pink wireless mouse, and no Avalon lamp. Styles live in `experience-focus.css`; decorative SVGs are excluded from the accessibility tree.


## Skills layout refinement

The skills section replaces the former S-shaped ribbon with one layered composition: a larger draggable terracotta checkerboard, pink arch, yellow starburst, and olive squiggle. The checkerboard tilts with the pointer; the starburst repels it subtly. The skills themselves use an open three-column index with restrained category motifs and inline text rather than outlined tags; the index adapts to two columns on tablets and one on mobile. All existing skill groups, individual skills, English/French, education, and coursework are preserved. `toolkit.css` contains the scoped layout; the shared interaction code still handles motion limits, touch dragging, and reduced motion.


## Older experience and About composition

The Avalon co-op entry adds a small abstract interface sketch; Bell adds a minimal network diagram. These are decorative native SVGs with restrained hover motion, smaller than the current-role treatment, and respect reduced motion. Existing employment facts, dates, and metrics are unchanged. About now groups the portrait and existing two-paragraph biography together, beside a larger miniature room on a warm organic background. A terracotta checker detail connects the portrait with the site’s graphic motifs. Desktop, tablet, and mobile recompose the same content, with less unused space and no additional slogans or biography text. The four existing room controls remain intact. Build and DOM interaction checks pass; rendered desktop/mobile layout review is still pending the user’s local run.


## Education grouped with About

Education follows the biography within the portrait column of About, beside the miniature room. Its previous full-width divider and oversized year were removed; a small forest/terracotta book illustration and compact typography integrate it into the same composition. University, degree, Computer Engineering co-op program, dates, and the native coursework disclosure are preserved. The skills section now contains only skills and tools; education appears once on the homepage.


## Projects header graphic refinement

The colliding oversized squiggle and negative-positioned Earworm transition have been replaced by one restrained SVG composition in the Projects heading’s own grid column. Stacked terracotta/pink/olive forms, a short olive wave, purple signal strokes, and a yellow accent carry the graphic language into Earworm without a second decorative record. The illustration is static, bounded, and scales down beside the mobile heading. It no longer floats above the Earworm article or shares space with project typography. The illustrated record player, app screens, and project content remain unchanged.


## Cozy About room with Cooper and Enzo

About follows Naomi’s supplied home-studio layout reference, with the heading, portrait, biography, and integrated education on the left and a larger warm room on the right. The backdrop blends toward warm cream; terracotta type, honey-colored floorboards, warm walls, books, trailing plants, a checked towel, cookies, and a watercolor painting carry the home/art/baking theme. One factual personal sentence mentions art, baking, and her dogs.

`illustration/CozyDog.astro` draws two original native SVG sketches from the supplied photos: Cooper is the cream/golden curly-coated dog resting on a sage cushion; Enzo is the darker wavy-coated dog sitting beside the desk with his blue bandana. The dogs use restrained side profiles with smaller heads, longer muzzles and legs, sparse coat texture, muted colors, and no decorative hearts or petting animations. The former Cooper/Enzo buttons and state handlers have been removed; the dogs are quiet details within the room. The desk lamp starts on and can be toggled off. The lamp, oven, monitor, and paint controls remain; mobile shows four labeled, wrapping buttons. The room remains a code-native illustration rather than a raster imitation of the reference. No image or animation dependency was added. The separate Avalon experience desk remains unchanged, with one monitor, multicolor keyboard, pink mouse, and no lamp.


## Earworm dark screen explorer and flashlight

`EarwormExplorer.astro` replaces the light screenshot picker with a dark app-colored interface (`--earworm-dark`, magenta, and purple). Six numbered view selectors, previous/next controls with wrapping, a visible counter, a live screen announcement, and full-size image links support exploration. Arrow keys and Home/End work within the selector group. Every choice points to its own screenshot panel. All screenshots remain visible in a responsive gallery without JavaScript.

`earworm-explorer.ts` brings back the pointer-glow concept from the original `FlashLight.jsx` as a local, native interaction. A Flashlight button toggles a magenta/purple glow and a subtle grid behind the content; it never masks screenshots or text. The pointer follows only on fine-pointer devices without reduced motion, with one event-driven animation frame and cached bounds. Keyboard focus can place the light on the focused control; touch and reduced motion use a stationary glow. Pointer exit, scrolling, resizing, hidden tabs, and preference changes cancel pending pointer work and restore the static position. No idle loop, global flashlight, React hydration, or new dependency is added. `earworm-explorer.css` owns the dark styling, progressive fallback, responsive controls, focus contrast, and short reduced-motion-aware view transition.

Validation includes build, strict TypeScript, screen switching and wraparound, keyboard focus, live announcements, flashlight toggle/following/bounds/batching, reduced-motion and coarse-pointer behavior, existing portfolio controls, links, and assets. These DOM tests do not render the page; full browser layout review remains pending the user’s local run.


## Full-width Earworm background

The whole Earworm article now uses the dark app-colored background, extending to both page edges. The Projects header and Trip Tailor keep separate shared-width containers, while Earworm has its own inner container for consistent text and screenshot alignment. This uses normal document layout rather than viewport-width or negative-margin breakout rules. White and muted lavender text, pink release accents, and a clearer record control keep the introduction readable on the dark background.

The flashlight glow, grid, and abstract graphic now sit behind the entire Earworm article; its existing toggle controls that whole region. Screen navigation stays local to App views. Expanding the archive invalidates the light’s cached bounds. The circular external-link arrow over the screenshot has been removed; the screenshot link and accessible full-size label remain. The screen browser no longer has an independent rounded dark card, so the section reads as one continuous composition.


## Projects-to-Earworm transition

The Projects heading and Earworm now share one continuous dark background. A short lavender fade at the top eases into it from the preceding section, with the heading safely below the fade for contrast. The heading graphic adopts magenta/lavender accents and the title’s period uses Earworm magenta. The former light-to-dark boundary and extra vertical gap between the heading and Earworm introduction are removed. Typography and graphics remain in separate grid columns, and Trip Tailor retains its own palette.


### Site-wide flashlight

A fixed, pointer-transparent viewport layer carries the pink/purple light and a subtle grid across the full portfolio, including the navigation and footer. The floating Flashlight button and the Earworm button control the same state. Pointer updates share one scheduled frame and do not measure layout; the light stays under the pointer while scrolling. Keyboard focus can illuminate controls. Tracking stops for reduced motion, coarse pointers, tab hiding, and pointer exit; the existing static Earworm glow remains available. No cursor replacement or content dimming is applied.

Validation: production build, strict TypeScript check, and 177 DOM/interaction checks passed. These checks do not render the page; visual layout requires a browser preview.


### Project palette and quieter global light

The sticky header uses cached bounds for the two project surfaces: near-black with pink accents over the Projects/Earworm opening, and blue-green with a yellow accent over Trip Tailor. Header color selection also runs with reduced motion, while geometry stays cached during scrolling. Original opening and About colors are unchanged; later paper tones are deeper and warmer.

Trip Tailor now has a full-width blue-green surface, readable light text, and a darker screenshot stage. Multi-stop gradients join Earworm to Trip Tailor and fade the project surface back into the current page color before Skills, including with JavaScript or motion disabled. The opening gradient is longer and softer.

The global flashlight uses 30% of its full opacity and a faint grid outside Earworm. Earworm retains its full effect. Pointer targets select the palette without layout measurement; one hit-test per scheduled scroll frame updates the palette when sections move beneath a stationary pointer. All controls retain their shared on/off state.

Validation: production build, strict TypeScript check, whitespace check, and 190 DOM/interaction checks. Browser rendering and visual gradient review remain unverified.


### Restored original project palette and transitions

Restored Trip Tailor’s light blue palette, original contained layout and screenshot stage, and the previous chapter colors and transition timing. Removed the recent full-width blue-green surface, extended gradient bridges, and extra transition spacing. The earlier Projects-to-Earworm opening, dark Earworm navigation, and quieter global flashlight are retained.


### Contact composition

Get in touch now pairs the existing heading with an illustrated envelope, inset letter, floral postage stamp, olive thread, checkerboard and oversized pink flower. The envelope is a labeled mailto link; hover or keyboard focus lifts the letter. Reduced motion keeps it static. The email address is visible again at 17–20px, with LinkedIn, GitHub and Résumé links below. The composition stacks below the copy on narrow screens. Existing section transitions and Trip Tailor colors are unchanged.

Validation: production build, whitespace check and 190 DOM/interaction checks passed. Browser layout and visual appearance are unverified.


### Experience-to-Projects edge

Removed the blurred cream/lavender gradient above Projects. A shallow, asymmetric SVG mask now carries the page color over the top of the dark surface, giving it a crisp curved edge. The mask occupies only a 32–64px decorative pseudo-element, does not intercept input, and is static under all motion preferences. Reduced the empty space below Experience and above the Projects label. Trip Tailor and the other restored transitions remain unchanged.

Validation: production build and whitespace check passed. No new interaction logic was added; rendered browser review remains unverified.


### Smaller flashlight and autumn About

Reduced the global flashlight radius from 290px to 170px, with a smaller grid reveal; the static Earworm glow is smaller too. Removed both flashlight buttons and their shared toggle logic/component. The effect still uses the quieter treatment outside Earworm and respects reduced motion and pointer capability.

About now has local olive, brown, ochre, rust and muted red accents, a copper rug, and a warmer harbour landscape. Six original oak/maple leaf SVGs drift around the section edges, behind the main content; four appear on small screens. The clipped, pointer-transparent leaf layer cannot expand page width or intercept room controls. Its CSS animations share one existing visibility/hidden-tab gate through inherited animation-play-state, with no new JavaScript animation loop. Reduced motion presents still leaves.

Validation: production build, strict TypeScript check, whitespace check and 192 DOM/interaction checks passed. Rendered layout remains unverified in a browser.


### Header profile icons

Replaced the top-right text Résumé button with three circular icon links for LinkedIn, GitHub and Résumé. Each has an accessible label, native title, 44px target, and the existing profile/document destination. They inherit the light/dark navigation colors, retain reduced-motion behavior, and fit the mobile header above the section navigation. Contact links are unchanged.

Validation: production build, whitespace check and 193 DOM/interaction checks passed. No browser layout check was performed.


### Work experience and shared profile icons

Renamed the section heading to Work experience. A bounded checker/pill/star composition adds color beside the heading, with restrained pointer reactions. Pink/ochre washes behind the current role, distinct illustration accents, and light tints for earlier roles add color while preserving the accepted desk hardware, role copy and résumé facts. Existing reduced-motion behavior covers the added shapes.

The footer wordmark now reads Naomi Ann. LinkedIn, GitHub and Résumé in Contact now have circular icons alongside their text labels. A shared ProfileIcon component keeps these SVGs identical to the top-right links; all destinations are unchanged.

Validation: production build, whitespace check and all 193 existing DOM/interaction checks passed. Browser layout remains unverified.


### Outlined autumn leaves and branch framing

Redrew the leaves as three irregular, outlined shapes in the supplied reference’s muted green, sage, ochre, rust, dusty pink and brown palette. Eighteen leaves now fall the full height of About with staggered timings, two crosswind paths and separate slow tumbling. Size-container units keep travel proportional to the section height, with a fixed-distance fallback. Ten leaves appear on mobile; reduced motion shows six still leaves. Two original branch sketches add autumn foliage at opposing corners behind the content.

The existing visibility gate pauses both inherited CSS animations offscreen or when the tab is hidden. The clipped layer stays outside layout and pointer/accessibility interaction. No new JavaScript or animation loop was added. A static SVG specimen preview was inspected; this is not a browser layout check.

Validation: production build, whitespace check and 193 existing DOM/interaction checks passed.
