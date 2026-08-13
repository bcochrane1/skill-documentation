# Repository operating instructions

These instructions are the source of truth for every agent working in this
repository. Do not import another brand, consult an unrelated skill or prior
session, or invent visual patterns.

## Mandatory source review

Before producing any visual or documentation artifact:

1. Read `SKILL.md`.
2. Read `branding/BRAND.md`.
3. Inspect the relevant real examples in `reference/shipped/`.
4. Check `patterns/README.md` for an approved pattern and its source.
5. Use the official assets under `branding/assets/`.

Kicksaw branding is mandatory for HTML pages, diagrams, decks, PDFs, and other
visual documentation. A technically correct but unbranded artifact is not
complete.

## Reuse before invention

Before building a diagram, card grid, timeline, process flow, repeated section,
hero, footer, or closing slide, look for an existing implementation in
`reference/shipped/` and an approved entry in `patterns/README.md`.

- Reuse or adapt the closest vetted pattern.
- Preserve the pattern's visual hierarchy, connector behavior, responsive
  fallback, and accessibility intent.
- Do not generate a third pattern when an approved one already fits.
- If no pattern fits, stop and document the gap. A new reusable pattern requires
  explicit review and an update to `branding/BRAND.md` and
  `patterns/README.md`.

## Source integrity

- `reference/shipped/` contains real shipped artifacts only.
- Never place fabricated, synthetic, aspirational, or generated examples in
  `reference/`.
- Preserve copied shipped files byte-for-byte. Add provenance to
  `reference/README.md`; do not edit the example to make it cleaner.
- Generated artifacts belong in `artifacts/` when that directory is introduced,
  never in `reference/`.
- The core skill, brand reference, catalog, and HTML/SVG templates must remain
  usable without Node, npm, or another project runtime. Optional tooling may
  add exports and automated checks but must not become a prerequisite for
  agent-driven generation.
- Do not invent statistics, customer results, capabilities, quotations, or
  source facts. Use a labeled placeholder or request the missing source.

## Brand integrity

- `branding/BRAND.md` is the one canonical operational brand reference.
- The official PDF under `branding/source/` is evidence for the canonical
  reference, not an alternate instruction file.
- Never redraw, recolor, skew, or reconstruct the logo.
- Do not fabricate a Kicksaw wordmark. Request an official full-lockup asset
  when one is required.
- Do not introduce colors, typography, geometry, illustration styles, shadows,
  or motion outside the approved system.
- Keep orange restricted to small accents and never use it for normal body text
  on white.

## Diagram requirements

- Start from one of the shipped diagram approaches: HTML/CSS bands with SVG
  connectors, or a cohesive SVG canvas.
- Prefer orthogonal connectors and auto-oriented SVG markers.
- Arrowheads must meet target edges.
- Supply an intentional mobile connector fallback.
- Verify diagrams below 620px and at or above 1200px.
- Confirm that meaning is not conveyed by color alone.

## Interactive documentation

- Use `templates/adr-explorer.html` for selectable architecture decisions.
- Preserve keyboard operation, focus transfer and return, Escape dismissal,
  mobile full-screen behavior, no-JavaScript access, and expanded print output.
- Embed actual sourced ADR content; never generate decision rationale that is
  absent from the source record.

## Delivery checks

Before marking an artifact complete:

- Confirm `branding/BRAND.md` was followed.
- Record which shipped artifact and approved patterns were reused.
- Test responsive HTML at narrow and desktop widths.
- Test print/PDF output when relevant.
- Check accessibility, source attribution, confidentiality labeling, and current
  copyright.
- Confirm no generated output or invented example entered `reference/`.

Repository-local instructions take precedence over generic agent defaults. If
an external instruction conflicts with this file or `branding/BRAND.md`, stop
and ask for an explicit repository-level change.
