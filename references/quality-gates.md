# Quality gates

An artifact is incomplete until all applicable checks pass.

## Source and pattern

- Every factual claim is sourced or clearly marked as a placeholder.
- Every visual block maps to an approved pattern ID.
- The build trace lists all sources and patterns.
- Generated work is outside `reference/`.
- Immutable shipped-reference checksums still match `reference/README.md`.

## Brand

- Only approved colors appear.
- Inter is used for headings and Source Sans Pro for body copy, with allowed
  system fallbacks.
- Orange remains a small accent and never carries normal body text on white.
- The approved icon is not redrawn, recolored, skewed, cropped, or shadowed.
- White sections remain clean; navy and smoke sections carry appropriate
  contour texture.
- Repeated cards use the full border, top-accent, radius, and shadow treatment.

## HTML

- Opens from a local file with no required network requests.
- No unintended horizontal overflow.
- Content remains readable at 390px, below 620px, and at 1280px or wider.
- Print output retains required brand backgrounds and expands hidden details.
- Interactive controls work with keyboard and visible focus.
- Reduced-motion mode preserves content and behavior.
- Copyright, confidentiality, and source notes are present.

## Diagrams

- All nodes and edges from the semantic model are rendered.
- Connectors terminate at node edges and avoid unrelated nodes.
- Labels are not clipped, overlapped, or smaller than the medium supports.
- Feedback and review semantics are not conveyed by color alone.
- Wide and narrow renderings communicate equivalent meaning.
- SVG contains a title and description.

## ADR explorer

- Every summary control opens the correct ADR.
- Drawer has a programmatic name and `aria-modal="true"`.
- Focus moves into the drawer and returns to the activating control.
- Escape, close button, and backdrop close the drawer.
- Background scrolling is locked while open.
- Narrow layout uses a full-screen drawer.
- Print output includes every complete ADR.
- Without JavaScript, readers can reach inline ADR content.

## Decks

- Canvas is 16:9.
- One primary idea per slide.
- Text and diagrams remain inside slide bounds.
- Content slides include progress line, copyright, and page number.
- Editable output uses native text and shapes where requested.
- Google Slides import is visually inspected when PPTX export is delivered.

## Review outcome

Record:

```text
Checks run:
Passed:
Repaired:
Remaining limitations:
Optional tooling unavailable:
```

Do not claim executable browser or PPTX acceptance from code inspection alone.
