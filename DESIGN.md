---
name: Gabriel Connolly · Field Notes
description: An editorial portfolio with a Wells Fargo portrait, a concise experience timeline and three illustrated project entries.
colors:
  paper: "#faf9f4"
  ink: "#14382e"
  accent: "#a1371b"
  secondary: "#c34720"
typography:
  display:
    fontFamily: "Newsreader"
  body:
    fontFamily: "Instrument Sans"
---

# Field Notes

An editorial portfolio with a Wells Fargo portrait, a concise experience timeline and three illustrated project entries. The first screen pairs graduation and role focus with direct contact and résumé links.

## Visual language

Use the green serif for names and section titles. Keep orange for the mark, index numbers and case links. Photographs document the people and places. The project prints in `src/components/Print.jsx` use a capsule, an eye and a map pin.

## Behavior

The opening photo has three frames. Keep the caption, alt text, numbers and current image in sync in `src/interactive.js`. The initial photo lives in `src/Home.jsx`. The remaining photos load on request.

Place shared page structure, focus states and case-study typography in `src/base.css`. Keep branch-specific layout and art direction in `src/index.css`. All fonts load locally. Honor reduced motion, preserve visible keyboard focus and keep essential content in the generated HTML. Test the home page from 320px to 1920px, including the menu change at 760px.
