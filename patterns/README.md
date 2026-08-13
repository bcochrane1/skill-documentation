# Approved reusable patterns

This index names patterns already demonstrated by official or shipped Kicksaw
work. It does not create new visual treatments. Open the cited source before
reusing a pattern.

## Page patterns

### Faceted navy hero

- Source: `branding/source/Kicksaw Blank Brand Template.pdf`, pages 1–2.
- HTML source:
  `reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html`
  (`.hero`, `.hero-facets`, `.hero-inner`).
- Use for: artifact title and primary opening statement.
- Required details: navy field, subtle topographic texture, cyan/blue angular
  facets, restrained orange badge, high-contrast copy.

### Alternating long-form section rhythm

- Source:
  `reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html`.
- Use for: multi-section HTML documents.
- Required details: textured navy hero, clean white section, textured smoke
  alternate, repeated alternation, textured navy footer.

### Navy closing treatment

- Source: official template pages 59–62.
- HTML source:
  `reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html`
  (`footer`, `.footer-inner`, `.footer-bottom`).
- Use for: contact, confidentiality, source, and copyright closure.

## Repeated-content patterns

### Bold-number outcome grid

- Source: official template pages 4, 12, 14–15, and 42.
- HTML source:
  `reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html`
  (`.outcomes-grid`, `.outcome-card`, `.outcome-num`).
- Use for: ordered outcomes, steps, principles, and short sequences.

### Bordered card with top accent

- Source: official template pages 18, 35–39.
- HTML sources:
  - solution overview: `.repo-card`, `.gov-card`, `.measure-card`
  - ecosystem architecture: `.lane-card`
- Use for: repeated scoped items and parallel lanes.
- Required details: surface, quiet border, top accent, 8px radius, and subtle
  shadow. Use the complete treatment.

### Circular icon-card grid

- Source: official template pages 30–40.
- HTML source:
  `reference/shipped/ai-forward-delivery-ecosystem-architecture-2026-08-08.html`
  (`.interfaces-grid`, `.iface-card`, `.iface-badge`).
- Use for: compact interfaces, capabilities, tools, and categorized features.

### Navy foundation band

- Source:
  `reference/shipped/ai-forward-delivery-ecosystem-architecture-2026-08-08.html`
  (`.foundation-band`, `.foundation-grid`, `.fnd-card`, `.trust-strip`).
- Use for: a shared governed layer supporting multiple interfaces or lanes.
- Required details: navy gradient, cyan texture, translucent cards, orange
  label, and a trust/governance strip when content warrants it.

## Diagram patterns

### Cohesive SVG architecture canvas

- Source:
  `reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html`
  (`.diagram-frame` and the architecture `<svg class="chart">`).
- Use when: nodes are compact and numerous and the relationship map matters
  more than rich card content.
- Required details: solid-filled nodes, real routed connectors, auto-oriented
  markers, legend, and caption.

### Layered HTML architecture with bus connectors

- Source:
  `reference/shipped/ai-forward-delivery-ecosystem-architecture-2026-08-08.html`
  (`.interfaces-grid`, `.foundation-band`, `.fan-bus`, `.lanes-grid`).
- Use when: nodes require rich card content and responsive reflow.
- Required details: clear layer labels, horizontal bus, vertical drops, a
  single-arrow mobile fallback, and optional dashed feedback rail.

### Review-gate flow

- Source:
  `reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html`
  (branch-model diagram).
- Use for: governed promotion or approval workflows.
- Required details: directional stages, visually distinct review gate, and
  explicit rule text.

### Chevron roadmap

- Source: official template page 48.
- HTML source:
  `reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html`
  (`.chevron-track`, `.chevron`, `.here-pin`).
- Use for: sequential phases and current-state markers.
- Required details: interlocking desktop segments and a deliberate stacked
  mobile treatment.

## Interactive documentation patterns

### ADR explorer

- Source: user-approved functional extension of the bordered-card pattern.
- Visual basis: official template pages 18 and 35–39 plus the shipped card
  systems.
- Implementation: `templates/adr-explorer.html`.
- Use for: selecting an architecture decision summary and reading the complete
  ADR without leaving the document.
- Required details: approved card treatment, accessible right-side drawer,
  keyboard and focus behavior, full-screen mobile layout, no-JavaScript access,
  and fully expanded print output.

## Pattern admission

A pattern may be added only when it is visibly demonstrated by an official
asset or confirmed shipped artifact. Record the source location, intended use,
required details, responsive behavior, and accessibility constraints.
