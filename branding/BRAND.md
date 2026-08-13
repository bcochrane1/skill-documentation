# Kicksaw brand reference

This is the canonical brand reference for this repository. All generated HTML,
diagrams, decks, and documentation must follow it. Do not substitute another
brand guide, infer a new visual system, or introduce an unapproved pattern.

## Authority and source order

When sources disagree, use this order:

1. `branding/source/Kicksaw Blank Brand Template.pdf` — official 62-page slide
   template supplied for this project and reviewed page by page.
2. `branding/assets/icon-mark.png` — supplied icon-only Kicksaw mark.
3. Real shipped artifacts in `reference/shipped/` — authority for how the slide
   system is adapted to responsive HTML and diagrams.
4. This file — the normalized rules extracted from those sources.

This file is the operational source of truth. The source deck remains evidence,
not a second set of instructions. If a future official asset changes a rule,
update this file and record the source change before generating new work.

The supplied general branding guide described an 86-slide source. The actual
PDF supplied to this repository contains 62 pages. This reference uses the
actual 62-page file as authoritative.

## Brand character

- Enterprise consulting: direct, human, specific, collaborative, outcome-led.
- Confident and structured, not flashy or playful.
- Generous whitespace with enough structure for dense tables, timelines,
  matrices, and architecture diagrams.
- Angular, faceted geometry for title moments; circles for transitions and
  icon badges. Do not mix those hero motifs indiscriminately.
- Visual variance should remain low. Reuse approved patterns before inventing.

## Color

```css
:root {
  --ks-navy: #043056;
  --ks-cyan: #68D5F8;
  --ks-blue: #0B70B9;
  --ks-orange: #DD6443;
  --ks-smoke: #EFEFEF;
  --ks-charcoal: #343335;
  --ks-white: #FFFFFF;
}
```

Use roughly 60% navy, 30% blue plus smoke, and 10% cyan plus orange.

- Navy is the foundation for headings, dark fields, footers, and trust anchors.
- Blue is the accessible action, link, active-state, connector, and chart color.
- Cyan is expressive: highlights, selected states, progress, and contrast on
  navy.
- Orange is restricted to decisions, alerts, badges, small accents, and a
  single emphasized data series. It is not a section background and must not
  carry normal-size text on white.
- Smoke is the alternate light surface and table-stripe color.
- Charcoal is body and secondary text on light surfaces.
- Data series order: blue, cyan, navy, orange, charcoal, then lighter tints.

Approved large-field gradients:

```css
--ks-gradient-cyan-blue: linear-gradient(135deg, #68D5F8 0%, #0B70B9 100%);
--ks-gradient-blue-navy: linear-gradient(135deg, #0B70B9 0%, #043056 100%);
--ks-gradient-orange: linear-gradient(135deg, #F1C1B4 0%, #DD6443 100%);
--ks-gradient-progress: linear-gradient(90deg, #043056 0%, #0B70B9 45%, #68D5F8 100%);
```

Do not place body copy across a gradient with uneven contrast.

## Typography

- Headings and titles: Inter.
- Body, subheads, captions, buttons, and labels: Source Sans Pro.
- Fallback: Arial or the platform sans-serif stack.
- Sentence case for headings.
- All caps only for short eyebrows, labels, and table headers.
- Use bold two-digit numerals (`01`, `02`, `03`) for ordered sequences.
- Avoid fabricated display fonts or a typeset imitation of the official logo.

The source PDF embeds Inter Regular, Medium, Semibold, Bold, ExtraBold and
Italic; Source Sans Pro Regular and Bold; and a small number of content-specific
fonts. The Kicksaw system is Inter plus Source Sans Pro. Other embedded fonts
must not be promoted into the core system.

For self-contained artifacts, embed licensed local font files when they are
provided. Otherwise use system fallbacks; do not load fonts from a public CDN.

## Spacing and geometry

- Base spacing unit: 4px.
- Approved scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96.
- Digital card radius: 8px.
- Slide canvas: 16:9. The supplied PDF is 720 × 405 points.
- Cards use a quiet 1px border, a 3–4px top accent, and a subtle functional
  shadow as a single treatment. Do not use only one or two pieces of this
  bundle on smoke backgrounds.
- Use dotted rules inside cards for item separation.
- Keep logo treatments free of shadows, clipping, skew, recoloring, or effects.

## Logo

The approved repository asset is `branding/assets/icon-mark.png`.

- Preserve aspect ratio and transparency.
- Never redraw, recolor, skew, crop, or reconstruct the icon.
- The official deck visibly contains a full icon-plus-wordmark lockup, but no
  standalone full-lockup asset was supplied. Do not extract a low-quality
  approximation from the PDF.
- If the full lockup is required, request an official asset. A temporary text
  label beside the icon must be disclosed as typeset text, not the official
  wordmark.

## Signature visual patterns

### Topographic texture

Use subtle contour-line texture on navy heroes, navy bands and footers, and
smoke alternate sections. Keep white sections clean. This creates the expected
alternating rhythm: textured dark or smoke section, clean white section.

Define one reusable pattern per artifact. Place it behind content with low
opacity:

- Navy hero: cyan lines at approximately 18%.
- Secondary navy band/footer: cyan lines at approximately 10%.
- Smoke section: navy lines at approximately 8%.

Texture is support, never the focal point. Do not cover text or diagrams.

### Faceted title geometry

For title and hero moments, use hard diagonal facets that bleed from an edge and
layer cyan, blue, and navy. The supplied icon uses the same angular language.
Do not replace facets with soft blobs.

### Circular transition field

Section-transition slides use a large cyan circle bleeding from an edge. Keep
the treatment separate from faceted title geometry.

### Progress signature

Content slides use a thin navy-to-blue-to-cyan progress line near the bottom,
with copyright and page number. Scrolling HTML may adapt this to a fixed
three-pixel scroll-progress bar.

### Numbered sequence

Use oversized bold two-digit numerals, a short rule, a concise heading, and
supporting copy. Prefer this to generic numbered circles for agendas, outcomes,
and ordered steps.

### Cards and repeated content

Repeated, scoped, or parallel content should use cards rather than undifferentiated
rows. Approved cards pair:

1. white or smoke surface,
2. quiet border,
3. 3–4px top accent in navy, blue, cyan, or restricted orange,
4. 8px radius, and
5. subtle navy-tinted shadow.

An optional small category pill may appear inside a card. Orange pill labels
may sit below a page title as a short subtitle badge.

### Icon treatment

Use simple, geometric, single-weight monoline icons. Place primary icons in
solid circular badges using navy, blue, cyan, or restricted orange. Do not
fabricate branded illustration libraries.

### Process and roadmap

Use interlocking horizontal chevrons or trapezoids for phase-based roadmaps.
Shade phases from cyan or blue toward navy and use a small orange marker for
the current phase. At narrow widths, replace the chevrons with a simple stacked
sequence rather than distorting them.

### Photography and illustration

Use only supplied, licensed imagery. Photography in the deck is cropped into
circles, partial circles, or edge-bleed angular shapes. Do not fabricate stock
photography or AI-generated people to imitate the examples.

### Closing treatment

Use a full navy field with the approved mark, a thin vertical divider, and
compact contact details. The minimal `Thank you.` variant is also approved.

### ADR explorer

Architecture decision summaries use the approved bordered-card treatment. A
selected decision opens in a white right-side drawer with navy headings, blue
section labels, restrained orange status emphasis, and a quiet navy-tinted
backdrop. The drawer becomes full-screen on narrow viewports and expands all
decision content for print.

The interaction is functional, not a new decorative treatment. It must support
keyboard operation, focus transfer and return, Escape and close-button
dismissal, a no-JavaScript path to the complete ADR, and source content embedded
in the document.

## Diagram conventions

Before building any diagram, inspect both shipped artifacts in
`reference/shipped/`.

Approved diagram constructions:

- HTML/CSS bands and card grids with small connector SVGs when nodes need rich
  text content.
- One cohesive SVG canvas with solid-filled nodes when nodes are numerous and
  compact.

Rules:

1. Prefer orthogonal connector routes: horizontal and vertical segments, bus
   bars, elbows, and straight drops.
2. When a diagonal is necessary, use an SVG marker with `orient="auto"`.
3. Arrowheads must terminate at the target edge, not float nearby.
4. Give repeated elements explicit modifier classes. Do not depend on
   `:nth-child()` when decorative or absolute siblings can change DOM order.
5. Multi-column fan-out connectors require a separate single-arrow mobile
   fallback.
6. Feedback loops use a dashed margin rail, a small rounded elbow, and a short
   final straight segment into the target.
7. Verify at a narrow viewport below 620px and a desktop viewport of at least
   1200px.
8. Do not ship outlined boxes connected only by divider lines. Relationships
   must be visibly routed.

## HTML adaptation

The shipped HTML examples establish these digital conventions:

- Content width of approximately 1140–1240px.
- Responsive card grids that collapse deliberately.
- Navy hero and footer, clean white content sections, and textured smoke
  alternates.
- Subtle card lift of 2–4px over 150–200ms.
- A fixed progress line may map the slide footer signature to scrolling.
- No aggressive parallax, bounce, auto-playing carousel, or speculative motion.
- Print styles preserve key brand backgrounds and hide web-only navigation.

Every finished client-facing page must include the current copyright, an
audience or confidentiality label where appropriate, and source/provenance
notes for factual content.

## Deck adaptation

- Use 16:9 layouts.
- Preserve the lower progress line, copyright, and page number on content
  slides.
- Use title, transition, body, icon, table/timeline, resource, and closing
  families as shown in the official template.
- Choose the closest existing layout before composing a new one.
- Keep title slides visually spare; do not fill their whitespace.
- Dense slides remain aligned to visible rows, columns, and rules.

## Accessibility and quality gates

- Maintain WCAG AA contrast for normal text.
- Never use orange for normal-size text on white.
- Provide alt text for meaningful imagery and hide decorative geometry from
  assistive technology.
- Preserve keyboard focus and reduced-motion behavior in interactive HTML.
- Test HTML at narrow and wide widths and in print/PDF output.
- Confirm diagrams remain understandable without color alone.
- Do not invent metrics, customer claims, capabilities, or source facts.

## Page-by-page source review

The source deck was reviewed page by page. The following ledger records the
visual family or pattern confirmed on each page:

- 1: navy title cover with texture, compact logo, client-logo placeholder.
- 2: navy title cover with large cyan/blue faceted edge geometry.
- 3: white title cover with compact logo and restrained typography.
- 4: navy numbered agenda with rules and right-aligned sequence.
- 5: navy section divider for team overview.
- 6: white four-person team grid.
- 7: white three-person team grid.
- 8: navy four-person team grid.
- 9: navy three-person team grid.
- 10: navy section divider for miscellaneous body slides.
- 11: navy title/body layout with blue rounded action treatment.
- 12: white four-column numbered sequence.
- 13: white two-by-two content grid.
- 14: navy four-row numbered sequence.
- 15: white four-row numbered sequence.
- 16: navy text-led statement slide with topographic texture.
- 17: white title, text, and bordered content panel.
- 18: white two-card layout with top rules and restrained shadow.
- 19: navy photo-led layout with circular badges.
- 20: white photo-led layout with navy content band.
- 21: white photo-led two-column layout.
- 22: navy circle-cropped photo with large numeric callouts.
- 23: white photo-placeholder layout with orange subtitle pill.
- 24: navy paired photo-placeholder layout.
- 25: navy structured list with orange subtitle pill.
- 26: navy structured list variant with large photo placeholder.
- 27: navy two-column structured list.
- 28: cyan-circle transition slide on navy.
- 29: navy section divider for icon slides.
- 30: white five-column circular-icon card row.
- 31: white six-item circular-icon list.
- 32: navy multi-item circular-icon list.
- 33: white split comparison with circular icon headers.
- 34: navy split comparison variant.
- 35: white four-step horizontal process.
- 36: white three-step horizontal process.
- 37: navy four-card icon grid.
- 38: navy three-card icon grid.
- 39: white two-card comparison with bottom accent rules.
- 40: navy four-icon column layout.
- 41: navy connected three-node flow.
- 42: white four-node circular sequence with dotted connectors.
- 43: navy section divider for tables and graphs.
- 44: white three-column table/content matrix.
- 45: white vertical timeline with alternating callout cards.
- 46: white resource/responsibility table.
- 47: white core-resource alignment matrix with blue bands.
- 48: white interlocking-chevron delivery timeline.
- 49: white month/week Gantt timeline.
- 50: white blank table.
- 51: navy section divider for resources.
- 52: white product-icon resource library.
- 53: white capability and integration icon library.
- 54: white people-illustration library.
- 55: white work-illustration library.
- 56: white miscellaneous graphics and logo-lockup library.
- 57: white monoline icon library.
- 58: navy white-monoline icon library.
- 59: navy section divider for conclusion slides.
- 60: navy logo-divider-contact closing slide.
- 61: navy contact slide with large orange edge-bleed circle.
- 62: navy minimal thank-you slide with centered full lockup.

## Change control

Any proposed new visual pattern must include:

1. the artifact need that existing patterns cannot satisfy,
2. the official or shipped source supporting the addition,
3. accessibility and responsive behavior,
4. review approval, and
5. an update to this file before reuse.
