---
name: Gabriel Connolly · Heavyweight
description: A software engineering portfolio framed by Gabriel’s strongman competition photography.
colors:
  paper: "#f6f4ed"
  ink: "#191918"
  accent: "#b62c12"
  secondary: "#ff5336"
typography:
  display:
    fontFamily: "Barlow Condensed"
  body:
    fontFamily: "Archivo"
---

# Heavyweight

A software engineering portfolio framed by Gabriel’s strongman competition photography. The opening deadlift leads directly to the Wells Fargo work, a project index and a section on leadership and training.

## Visual language

Set display headings in condensed type. Keep paragraphs in Archivo. Use the bright red on the dark cover and the darker red on white. The 230 kg number belongs to the lift. Engineering results carry their own units and qualifications.

## Behavior

The deadlift is a responsive photograph with a separate mobile crop. Use the full image on narrow screens above the text. The experience link scrolls directly to Wells Fargo. Native disclosures hold the two leadership stories.

Place shared page structure, focus states and case-study typography in `src/base.css`. Keep branch-specific layout and art direction in `src/index.css`. All fonts load locally. Honor reduced motion, preserve visible keyboard focus and keep essential content in the generated HTML. Test the home page from 320px to 1920px, including the menu change at 760px.
