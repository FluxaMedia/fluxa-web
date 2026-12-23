# Fluxa UI/UX Design Standard

This is the repository-wide design contract for Fluxa’s website, documentation, account surfaces, and future mobile and desktop applications. Read it before making any UI, UX, layout, interaction, motion, typography, asset, responsive, or accessibility change.

Conversation with the project owner may be in Turkish. All produced artifacts must be in English unless the task explicitly requests another language: UI copy, code comments, documentation, design files, commit/PR text, labels, demo content, and accessibility text.

Last reviewed: 2026-12-23

## 1. Product design stance

Fluxa is a media hub. The design must prioritize discovery, playback, personalization, collections, and reliable source connections over decorative chrome.

Every screen must make these questions easy to answer:

1. Where am I?
2. What can I do here?
3. What is the most important next action?
4. What is the current system state?
5. Can I undo, cancel, go back, or recover from an error?

### Priority order

1. User intent and meaning
2. Information hierarchy and scanability
3. Accessibility and input flexibility
4. Platform-appropriate behavior
5. Visual identity and polish
6. Decorative detail

Remove decoration when it weakens one of the first five priorities.

## 2. Anti-slop quality gate

The following are prohibited by default:

- Fake metrics, random status labels, invented dashboards, or data that has no product meaning.
- Repeated card grids, empty glows, orbit lines, dots, gradients, or decorative shapes used only to fill space.
- CSS-made substitutes for a real poster, avatar, logo, product image, or brand mark when a real asset exists. Illustrated app screens are allowed on the landing page when they use real stills and marks.
- Reusing the same poster or artwork across every scene without a product reason.
- Tiny labels and dense microcopy that make the main action or content unreadable.
- Desktop UI shrunk into a phone. Responsive design is reflow, reveal, presentation change, or removal of secondary content.
- Critical behavior that works only on hover, drag, a custom gesture, or a particular pointer device.
- States communicated by color alone.
- Putting every element in a rounded card. Use lists, panes, rails, bands, tables, and open space when they better express the information.
- Important product copy rendered as raster text. UI text must remain HTML or native text; text belonging to a poster or brand asset is the exception.
- Inert controls, fake interactions, or a screenshot shipped as the product interface.

### Real asset policy

- Know the source, license, intended crop, and focal point of every poster, avatar, logo, or background image.
- Prefer optimized local assets over runtime hotlinks.
- Download at the largest real render size, not at 4K when the asset is rendered as a small poster.
- Preserve aspect ratio. `object-fit: cover` is acceptable only when faces, logos, titles, and important subjects remain visible.
- Reuse an asset only when the repetition explains a real product relationship.
- Keep asset attribution or source notes when the project license or distribution context requires it.

## 3. Design process

### 3.1 Define the user and task

Before visual work, answer:

- Who is the primary user?
- What job are they trying to complete?
- What does success look like?
- What is the most expensive mistake?
- Which data is real and which data is only sample data?

Write a one-sentence task: `The user completes [goal] in [context] within [acceptable effort/time].`

### 3.2 Information architecture

- Group content by the user’s mental model and task, not by the database schema.
- Separate primary navigation, secondary filtering, and content actions.
- Use progressive disclosure for advanced or rare settings; keep the primary path visible.
- Give each screen one visually dominant primary action.

### 3.3 State inventory

Design at least these states for every major component:

- default
- hover, when hover exists
- focus-visible
- pressed or selected
- disabled
- loading
- empty
- error
- success
- destructive confirmation
- offline or partial data

Loading, empty, and error states are part of the initial design, not post-launch copy.

### 3.4 Design system first

Before implementation, define tokens, type ramp, spacing, component anatomy, asset treatment, responsive behavior, and interaction states. Two components that solve the same job must not create two unrelated visual languages.

### 3.5 Implement and verify

Build real content and real state before polish. Verify visual claims in a browser, simulator, or device. Test at least one desktop size, one narrow mobile size, and one large or resized window.

## 4. Shared visual system

### 4.1 Color

Color is a hierarchy and state tool, not decoration.

- Use semantic tokens such as `background`, `surface`, `surface-raised`, `border`, `text`, `text-muted`, `text-subtle`, `accent`, `success`, `warning`, `danger`, and `info`.
- Do not scatter raw color values through components.
- Reserve accent color for primary actions, selected states, and meaningful emphasis.
- Never communicate a state with color alone; add text, shape, icon, position, or structure.
- Target at least 4.5:1 for normal text, 3:1 for large text, and 3:1 for UI boundaries and non-text controls.
- Do not use low-contrast small text as the default dark-theme treatment.
- Text over imagery requires real contrast through placement, scrim, or background treatment.
- Theme changes must preserve semantic meaning; simply inverting hex values is not enough.

### 4.2 Typography

The web palette lives in `src/styles/base.css`: background `#0a0b0f`, surface `#14161d`, raised `#1d2029`, ink `#f4f5f8`, soft text `#c3c6d0`, faint text `#949aa8`, and amber `#ffb45c` as the accent for focus, selected states, progress and small emphasis. Primary actions are ink pills. Panels and cards use 14–18px radii and separate by surface tone before borders. The landing page content maximum is 78rem, with at least 20px compact gutters; the root size scales with the viewport so large screens do not read as a small column.

Landing visitors should understand the product, choose their platform, and reach the appropriate release or installation guide in a few actions. The landing page shows HTML/CSS illustrations of the app (TV and phone home, source list, player, profile picker) built from Blender Open Movie stills and sample data. They are labelled as illustrative, never respond like working controls, and only show features the released app has. Download selection must work while release data loads and when it fails; ambiguous builds link to the release page instead of guessing an architecture.

- Use one type family per product surface unless a second family has a clear semantic role.
- Use Manrope, self-hosted from `src/assets/fonts`, for the Fluxa web surface.
- Avoid Light and Thin weights for small UI text. Use Regular or Medium for body UI and Semibold or Bold for hierarchy.
- Define explicit roles: display, h1, h2, h3, body, body-small, label, caption, and code.
- Use one dominant heading level per screen; do not confuse visual size with semantic heading order.
- Keep long-form reading around 45–75 characters per line.
- Use line height that prevents small text from feeling cramped.
- Text must survive increased font size without clipping, overlap, or hiding important content behind ellipsis.
- Use tracking sparingly, mainly for short uppercase labels. Do not add decorative tracking to body copy.

### 4.3 Spacing and grid

- Use a 4/8-based spacing system, with exceptions only for optical correction.
- Use at least 16px edge gutters on narrow web layouts and generally 24–32px on wider surfaces.
- Separate component padding from inter-component gap in the token system.
- Give content a max width so wide screens do not produce unreadable lines.
- Use grids and alignment to show meaningful relationships, not to force visual symmetry.
- Preserve alignment lines when they help users scan or understand hierarchy.

### 4.4 Shape, border, and elevation

- Use a small radius scale for controls, fields, panels, and dialogs.
- Do not round every surface identically.
- Use borders when they clarify grouping or boundaries, not as decorative frames.
- Use shadows for elevation, modal separation, or focus—not as a default ornament.
- Elements on the same plane should share an elevation language.

### 4.5 Icons and brand marks

- An icon must clarify an action or object; it must not replace necessary text with an ambiguous glyph.
- Keep stroke weight, optical size, corner character, and alignment consistent.
- Use real tracker, platform, and brand assets instead of spelling a logo with arbitrary letters or shapes.
- Icon-only controls require an accessible name and visible context or tooltip.
- Do not communicate an important result through an icon alone.

## 5. Web design

### 5.1 Page structure

- Use semantic HTML: `header`, `nav`, `main`, `section`, `aside`, `footer`, and correct heading order.
- The first viewport must communicate brand, page purpose, and the primary next step.
- Provide a skip link, visible focus, logical tab order, and keyboard access to the core flow.
- Separate navigation, content, and actions visually; hiding a mobile menu must not remove access.
- Choose semantic elements based on meaning, not visual size.

### 5.2 Responsive behavior

Choose breakpoints where content breaks, not by memorizing device names.

- Compact: roughly 320–599px; one column, short navigation, one pane.
- Medium: roughly 600–1023px; controlled two-column layouts where they remain useful.
- Expanded: 1024px and above; split views, sidebars, and detail panes may appear.
- Wide: 1440px and above; constrain content and use additional whitespace intentionally.

These are starting hypotheses. A component’s minimum readable width is the stronger constraint.

Every responsive transition must be one of:

- reflow: the same content moves into a new order
- reveal: secondary content appears or hides
- presentation change: a card becomes a list, or a bottom sheet becomes a side sheet
- remove: genuinely secondary or duplicated content is removed

Never shrink typography or hit areas just to force a desktop layout into a phone.

### 5.3 Web interaction

- Hover is supplementary. Critical behavior must also work with click, touch, keyboard, and assistive technology.
- Use links for navigation and buttons for actions or state changes.
- Forms need labels, errors associated with their fields, format guidance, and a success state.
- Loading should not unnecessarily block the user; skeletons should reflect the real content shape.
- Use toasts for secondary feedback only. Critical information must remain available in the page state.
- Move focus into an opened dialog, keep it inside, and restore it to the trigger on close. Define Escape and outside-click behavior.
- For tabs, accordions, menus, dialogs, comboboxes, and grids, follow the WAI-ARIA Authoring Practices keyboard and state model.

## 6. Mobile app design

Mobile is not a scaled-down desktop. Design for one-handed reach, safe areas, keyboard appearance, orientation, permissions, interruptions, and system back behavior.

### 6.1 Navigation

- Keep top-level navigation to roughly 3–5 primary destinations.
- Use platform-appropriate tab bars, navigation bars, rails, and back behavior.
- Back must lead to the expected previous state. Confirm only when data loss is possible.
- Deep links, notifications, and restored state must preserve context.

### 6.2 Touch and gestures

- Use at least 44pt on iOS and 48dp on Android as practical touch targets. Web controls should be at least 24×24 CSS px at minimum and preferably 44–48px for touch-heavy flows.
- Separate nearby controls to prevent accidental taps.
- A swipe or drag must not be the only way to complete a critical task; provide a button or keyboard alternative.
- Use short contextual gesture hints instead of permanent onboarding overlays.

### 6.3 Mobile content

- Place the primary action within comfortable thumb reach while respecting safe areas.
- When the keyboard opens, keep the focused field and its error visible.
- If an entire list row is tappable, make that affordance clear and separate nested actions.
- An empty state must explain why it is empty and offer a real next step.

## 7. Desktop app design

Desktop is not a large phone. Window resizing, keyboard and mouse input, menus, drag and drop, context menus, multiple windows, and platform conventions are part of the design.

### 7.1 Shared desktop rules

- Design the minimum window size and behavior at every resize point.
- Use sidebar + content or list + detail split views for long-lived, information-heavy work.
- Keep frequent commands in toolbars; place less frequent commands in menus or context menus.
- Prefer undo for reversible destructive actions; confirm only when recovery is not obvious.
- Expose keyboard shortcuts and avoid conflicts. Never make a critical workflow mouse-only.
- Hover, right-click, and drag/drop may enhance a flow, but must not hide critical information.
- Prefer inline edit or a side panel when it preserves context better than a modal.

### 7.2 macOS

- Follow Apple HIG guidance for safe areas, Dynamic Type, focus, toolbars, menus, and navigation.
- Test window resizing, display scale, multiple displays, and keyboard shortcuts.
- Use native system behaviors where they improve familiarity; do not paste mobile/web chrome into a Mac window.

### 7.3 Windows

- Follow Fluent principles for hierarchy, commanding, layout, navigation, typography, motion, and accessibility.
- Account for title bars, caption buttons, Snap Layouts, keyboard navigation, and high-contrast behavior.
- Use Mica/Acrylic as restrained surface hierarchy, not as constant decoration.
- Keep familiar Windows command and menu behavior rather than replacing every native convention with custom chrome.

### 7.4 Linux

- Do not assume one distribution, desktop environment, font scale, or window manager.
- Test system theme, keyboard navigation, font scaling, and resizable windows.
- Use Fluxa’s semantic design system consistently instead of pretending to be one distribution’s native app.

## 8. Fluxa media surfaces

### 8.1 Home and discovery

- Use real content, clear row titles, and visible content type.
- Preserve poster aspect ratio and avoid unreadable text overlays.
- A row title must explain its source or collection logic.
- “Continue watching”, “Recently added”, and “Recommended” rows must reflect actual product behavior.
- Design loading, empty, offline, and partial-catalog states separately.

### 8.2 Collections

A collection is not merely a poster rail. It is a named or themed list that a user creates, edits, and revisits.

- A collection card includes name, optional description/source, item count, and a primary action.
- The collection model must make add, remove, reorder, and detail navigation understandable.
- Genre or theme examples such as Action, Adventure, and Sci-fi are useful when they reflect the real collection model. Random filler titles are not.
- Empty collections offer add, import, or discover actions.
- Repeating a poster is allowed only when the relationship between collection and playback is the point of the scene.

### 8.3 Watch tracking

- Progress is not only a percentage bar. Show content name, season/episode when relevant, resume position, and the continue action.
- Use real provider logos and correct proportions; do not replace provider identity with green dots and text.
- Separate synced, pending sync, failed sync, and offline states.
- If providers have different sources of truth, expose that relationship in the UI rather than implying they are identical.

### 8.4 Addons

- An addon surface shows name, category, connection state, last update or supplied content type.
- After connection, show the catalog result; “Connected” alone is not useful feedback.
- Design install, configure, enable/disable, remove, and error flows as separate states.
- Use real addon logos and user-understandable names.

## 9. Motion standard

Motion must explain state, hierarchy, or spatial continuity—not merely prove that something can move.

### Use motion to

- show where new content came from
- direct attention to a newly opened panel
- explain reorder and insertion
- show playback progress or sync changes
- connect an object as it moves between contexts

### Avoid

- continuously looping decoration
- many unrelated objects moving in different directions
- large zooms, parallax, flashes, and sudden shaking
- intro animation that delays the task
- motion that ignores `prefers-reduced-motion`

Starting timing tokens:

- micro feedback: 100–160ms
- control transition: 160–220ms
- panel/popover: 220–320ms
- page/state transition: 300–450ms
- use ease-out for small UI movement; use physical easing only when it communicates continuity

Every meaning carried by motion must remain understandable as a static state when motion is disabled.

## 10. Accessibility baseline

Target WCAG 2.2 AA and the accessibility expectations of the platform being used.

- Complete every core task with a keyboard.
- Keep focus visible, high contrast, and unobscured by viewport edges or overlays.
- Keep focus order logical and aligned with visual reading order.
- Meet text and non-text contrast targets.
- Do not use color as the only state signal.
- Provide appropriately sized and separated targets.
- Support zoom, larger text, and reflow without clipping important content.
- Give meaningful images useful alt text and decorative images an empty alt value.
- Provide captions or an equivalent transcript for video.
- Associate form errors with fields and provide a concrete recovery action.
- Implement dialog focus trap, Escape, close, and restore-focus behavior.
- Use live regions only for important dynamic updates.
- Respect reduced motion, reduced transparency, contrast, and color-scheme preferences.
- Test long translations, RTL, date/number formats, and font fallback.

Prefer native HTML/native controls. ARIA does not repair a semantically wrong or keyboard-incomplete custom widget.

## 11. Content and UX writing

- Write short, concrete, user-facing English.
- Use the user’s language, not internal system terminology.
- Label actions by outcome: `Save collection`, `Add profile`, `Continue watching`.
- Avoid context-free labels such as `Submit`, `OK`, `Click here`, and `Something went wrong`.
- An error explains what happened, why it happened when useful, and what the user can do next.
- Do not repeat the heading in the supporting text.
- Demo content must explain real product behavior and must not invent product claims or random metadata.

## 12. Performance and assets

- Resize and compress to the real render size; choose WebP, AVIF, or SVG appropriately.
- Preload only first-viewport assets; lazy-load content below it.
- Use `srcset` and `sizes` for large responsive image sets.
- Prefer `transform` and `opacity` for animation.
- Account for GPU, battery, and low-end-device cost of continuous animation.
- Video needs an appropriate poster, `muted`, `playsinline`, visibility pause behavior, and reduced-motion handling.
- Avoid unnecessary runtime remote requests and hotlinks; core surfaces should remain usable when a third-party service is unavailable.

## 13. QA checklist

### Task

- [ ] Primary user task is written in one sentence.
- [ ] Success, loading, empty, error, offline, and destructive states exist.
- [ ] There is one visible primary action.
- [ ] Undo or cancellation is possible where appropriate.

### Visual

- [ ] The first viewport has a clear purpose and hierarchy.
- [ ] Real assets are used; there are no placeholders or meaningless AI decoration.
- [ ] Asset repetition is intentional.
- [ ] Typography roles are consistent.
- [ ] Grid, alignment, spacing, and max-width are consistent.
- [ ] Decorative cards, gradients, glows, and badges have a product reason.

### Responsive and platform

- [ ] Compact, medium, expanded, and wide states are tested.
- [ ] Every responsive change is a deliberate reflow, reveal, presentation change, or removal.
- [ ] Safe areas, orientation, Dynamic Type, and font scaling are tested.
- [ ] Resized desktop windows, keyboard input, and context behavior are tested.
- [ ] Platform-specific conventions are respected.

### Accessibility

- [ ] Keyboard and focus order work.
- [ ] Focus is visible and not obscured.
- [ ] Contrast, target size, zoom, and text scaling work.
- [ ] Semantic HTML, accessible names, labels, and alt text exist.
- [ ] Reduced motion, reduced transparency, and color-only states are handled.
- [ ] Long text, RTL, localization, and a screen-reader smoke test are covered.

### Motion and performance

- [ ] Motion has a meaning.
- [ ] The static state still communicates the same information.
- [ ] There is no flash, jank, or large distracting parallax.
- [ ] Images use the correct crop and loading strategy.
- [ ] The console is clean and the core flow works.

## 14. Fluxa repository rules

- Read this file before every UI/UX change.
- Use the existing `url()` helper for Astro base-path-safe assets; do not hardcode deployment paths.
- Shared tokens and chrome live in `src/styles/base.css` and `src/components/SiteNav.astro`; icons come from Lucide through `src/components/Icon.astro` and are rendered at build time.
- Preserve the existing type and icon conventions unless a deliberate system change is documented.
- Connect new UI behavior to real state; do not ship inert demo controls.
- Keep landing, docs, and account surfaces on the same token and typography language. Name surface-specific variants explicitly.
- Add a `prefers-reduced-motion` rule for CSS motion.
- Run `npm run build` after rendered changes. When possible, verify desktop and mobile screenshots and the core interaction.
- Review content accuracy before layout, layout before typography, and typography before polish.
- Ask: “Does this element explain the real product or help the user complete a task, or is it only filling the screen?”

## 15. References

- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C WCAG 2.2 changes](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Apple Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Apple Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Apple UI Design Dos and Don’ts](https://developer.apple.com/design/tips/)
- [Android adaptive layouts](https://developer.android.com/design/ui/mobile/guides/layout-and-content/adapt-layout)
- [Material 3 accessible design](https://m3.material.io/foundations/accessible-design/overview)
- [Material 3 adaptive design](https://m3.material.io/foundations/adaptive-design/overview)
- [Microsoft Fluent accessibility](https://fluent2.microsoft.design/accessibility)
- [Microsoft Fluent motion](https://fluent2.microsoft.design/motion)
- [Windows app design guidelines](https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview)
- [Nielsen Norman Group — 10 usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Nielsen Norman Group — progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/)
- [MDN — accessibility media queries and reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility)

These references are used as decision and quality frameworks, not as visual styles to copy. User intent, platform conventions, and Fluxa’s real content model come before visual trends.
