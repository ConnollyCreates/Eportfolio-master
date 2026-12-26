---
name: Gabriel Connolly · Relay
description: A backend engineering portfolio with an interactive Salt32 scan.
colors:
  paper: "#0b1215"
  ink: "#f3f7f8"
  accent: "#bafa72"
  secondary: "#92ceff"
typography:
  display:
    fontFamily: "Space Grotesk"
  body:
    fontFamily: "Inter"
---

# Relay

A backend engineering portfolio with an interactive Salt32 scan. Switch between normal delivery, a repeated job and an unavailable provider. The model runs in the browser and never calls a production service.

## Visual language

Use lime for actions and the active queue, blue for secondary facts, and a muted red for a provider failure. Pair each state with a text explanation. Reserve monospaced type for short labels, job totals and dates.

## Behavior

Keep the Salt32 demo optional. The SVG describes one simplified scan. The model in `src/components/model.js` returns a fresh result for each scenario. Its assertions live in `scripts/scan.test.mjs`. The normal diagram and a full explanation remain available without scripting.

Place shared page structure, focus states and case-study typography in `src/base.css`. Keep branch-specific layout and art direction in `src/index.css`. All fonts load locally. Honor reduced motion, preserve visible keyboard focus and keep essential content in the generated HTML. Test the home page from 320px to 1920px, including the menu change at 760px.
