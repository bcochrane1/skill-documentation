# Component catalog

Use these IDs in composition briefs and build traces.

## Page assets

### `faceted-hero`

Use once at the opening of a substantial HTML document or title slide.

Required: navy field, subtle cyan topographic texture, cyan/blue angular
facets, restrained orange eyebrow, high-contrast title, and concise lede.

### `alternating-section`

Use for long-form document rhythm. Alternate clean white sections with smoke
sections carrying subtle navy contour texture. Do not texture white sections.

### `navy-closing`

Use for closing/contact content. Include the approved icon, minimal contact
details, confidentiality, sources, and current copyright.

## Collection assets

### `bold-number-grid`

Use for ordered outcomes, principles, and short sequences. Each item has a
two-digit number, short rule, heading, and concise explanation.

### `accent-card-grid`

Use for repeated scoped or parallel content. Every card must use the complete
treatment: quiet border, top accent, 8px radius, and subtle shadow.

### `circular-icon-grid`

Use for compact interfaces, capabilities, or tools. Use simple monoline icons
or text numerals inside solid circular badges.

### `navy-foundation-band`

Use for the shared layer that supports several interfaces, delivery lanes, or
outputs. Pair a textured navy field with translucent cards and an optional
trust/governance strip.

## Diagram assets

### `svg-architecture`

Use for compact, relationship-heavy diagrams. Draw one cohesive SVG with
solid-filled nodes, real routed connectors, a legend, and a caption.

### `layered-architecture`

Use when nodes need rich card content. Build labeled layers as HTML/card bands
and use SVG buses, drops, and feedback rails between them.

### `review-gate-flow`

Use for governed promotion and approval workflows. The review gate must be
visually distinct and the governing rule must be explicit.

### `chevron-roadmap`

Use for sequential phases. Use interlocking chevrons on wide layouts and
stacked cards on narrow layouts.

## Interactive assets

### `adr-explorer`

Use when a document summarizes multiple architecture decisions and readers need
the complete ADR without leaving the page.

Structure:

- an approved `accent-card-grid` of ADR summaries;
- each card is a real button with decision title, status, date, and summary;
- an accessible right-side drawer containing the selected ADR;
- a full-screen drawer on narrow viewports;
- a non-JavaScript fallback that links to inline ADR content;
- print output that expands every ADR after the summary grid.

The drawer must support Escape, close button, focus transfer on open, focus
return on close, backdrop click, scroll locking, and `aria-modal`.

## Selection rules

- One hero treatment per artifact.
- Repeated content uses a collection asset, not improvised rows.
- Diagram nodes with substantial prose use `layered-architecture`; compact
  nodes use `svg-architecture`.
- Phase progression uses `chevron-roadmap`.
- Approval or promotion uses `review-gate-flow`.
- Full decision content uses `adr-explorer`; summaries alone use
  `accent-card-grid`.
- Do not mix faceted title geometry with the cyan-circle transition motif in
  the same visual moment.
