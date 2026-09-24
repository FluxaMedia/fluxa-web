# Fluxa repository instructions

Before making any UI/UX, layout, interaction, motion, typography, asset, responsive, or accessibility change, read [`DESIGN.md`](./DESIGN.md) and apply its rules.

Treat `DESIGN.md` as the repository-wide design source of truth. If a task intentionally deviates from it, document the reason in the handoff and update the design standard when the deviation becomes a reusable product rule.

The owner may communicate in Turkish, but all produced artifacts must be in English by default: UI copy, code comments, documentation, design files, labels, demo content, accessibility text, and commit/PR text.

For rendered frontend changes, validate the real flow at desktop and mobile sizes, respect `prefers-reduced-motion`, use real product assets where available, and run the project build before handoff.
