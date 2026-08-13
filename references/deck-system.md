# Deck system

Decks use the official 16:9 Kicksaw template language. Google Slides is the
default editing destination; editable PPTX is the portable interchange format.

## Core layouts

### Title

Navy background, subtle cyan contour texture, sparse title block, and cyan/blue
facets bleeding from one edge. Use no more than title, subtitle/date, and
required client attribution.

### Transition

Navy background with one large cyan circle bleeding from an edge. Use a short
section title only. Do not combine the circle and faceted title geometry.

### Content

White or navy field with a strong title, optional short subheading, and one
primary content structure. Keep one core idea per slide.

### Card grid

Use two to four cards. Apply the complete approved card treatment. Reduce copy
before reducing type size.

### Diagram

Use one diagram plus a short title and, if needed, one-sentence takeaway. Keep
diagram text editable. Use the same semantic model as standalone SVG/HTML.

### Roadmap/timeline

Use the approved chevron roadmap, vertical timeline, or Gantt family from the
official template. Choose based on content, not visual novelty.

### Closing

Use the approved navy contact treatment or minimal `Thank you.` layout.

## Required slide furniture

Content slides include:

- thin navy-to-blue-to-cyan progress line;
- copyright;
- page number;
- confidentiality label when appropriate.

## Density limits

- Title: one message.
- Content: one primary idea, up to four supporting items.
- Card grid: two to four cards.
- Diagram: labels remain readable at normal presentation scale.
- Table: remove nonessential columns before shrinking type.

## Optional export

An agent can always produce an HTML deck using the same patterns. Editable
PPTX requires optional export tooling. If unavailable, provide the HTML deck
and standalone SVG diagrams and disclose that PPTX export was not run.

After PPTX export, import into Google Slides and verify:

- fonts fall back acceptably;
- shapes and text remain editable;
- connectors remain attached visually;
- no content crosses slide bounds;
- gradients, transparency, and image crops survive import.
