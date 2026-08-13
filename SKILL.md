---
name: kicksaw-documenter
description: Creates consistent Kicksaw-branded HTML documents, architecture diagrams, ADR explorers, and presentation decks from vetted sources and approved reusable patterns. Use when an agent needs to document a topic, visualize architecture, assemble client-facing collateral, or convert source material into Kicksaw documentation.
---

# Kicksaw Documenter

Create Kicksaw documentation by composing approved assets. Do not design each
artifact from scratch.

## Required reading

Before generating anything, read:

1. `AGENTS.md`
2. `branding/BRAND.md`
3. `patterns/README.md`
4. `reference/README.md`

Then inspect the relevant real artifact under `reference/shipped/`. For
diagrams, inspect both shipped HTML files.

## Workflow

### 1. Resolve the documentation need

Identify:

- artifact type: HTML document, standalone diagram, ADR explorer, or deck;
- audience, purpose, confidentiality, and desired output format;
- factual source files and required content;
- whether the artifact extends an existing deliverable;
- which approved patterns fit the content.

Ask only for missing facts that materially affect the result. Never invent
metrics, claims, architecture components, decisions, or customer details.

### 2. Create a composition brief

Before writing output, record:

```yaml
artifact:
  title:
  type: html | diagram | adr-explorer | deck
  audience:
  purpose:
  confidentiality: public | internal | confidential
sources:
  - path-or-url
patterns:
  - approved-pattern-id
outputs:
  - html | svg | pptx
```

Use pattern IDs from `references/component-catalog.md`. Unsupported patterns
must stop at a documented gap unless the user explicitly approves a new
repository pattern.

### 3. Compose from approved assets

- Start HTML from `templates/document-shell.html`.
- Use section structures in `references/component-catalog.md`.
- Use `references/diagram-system.md` for architecture and process diagrams.
- Use `templates/adr-explorer.html` for selectable ADR cards and the detail
  drawer.
- Use `references/deck-system.md` for 16:9 decks.
- Use `references/handoff.md` for installation, prompts, troubleshooting, and
  pattern admission.
- Keep all CSS, JavaScript, SVG, and required images self-contained unless the
  user requests a maintainable multi-file site.

Adapt content and density; preserve the approved visual hierarchy, geometry,
color discipline, responsive behavior, and accessibility semantics.

### 4. Build diagrams from semantics

Write a renderer-neutral diagram model before drawing:

```yaml
diagram:
  family: system-context | layered-architecture | component-container |
    data-flow | sequence | process-workflow | roadmap | operating-model |
    governance | review-gate
  title:
  nodes:
    - id:
      label:
      kind: primary | supporting | external | review | foundation | output
      layer:
      lane:
  edges:
    - from:
      to:
      label:
      kind: flow | data | control | feedback | dependency
```

Render the same model as:

- standalone SVG;
- embedded responsive HTML;
- editable PPTX shapes when optional export tooling is available.

If PPTX tooling is unavailable, still produce HTML/SVG. State that editable
PPTX export was not run; never pretend that a presentation was generated.

### 5. Verify

Run the checks in `references/quality-gates.md`.

At minimum:

- compare the result with the relevant shipped reference;
- confirm every visual block maps to an approved pattern;
- verify narrow and wide behavior;
- inspect every diagram connector and label;
- check source attribution, confidentiality, and copyright;
- confirm no generated artifact entered `reference/`.

When optional tooling is available, use it for browser and PPTX validation.
Tooling strengthens the skill but is not required to use it.

### 6. Deliver with traceability

Place generated output under `artifacts/<artifact-id>/` and include
`build-trace.md` with:

- source files used;
- pattern IDs used;
- outputs created;
- checks performed;
- limitations or unavailable optional exports;
- approved deviations.

## Hard stops

Stop and ask when:

- factual sources are missing;
- a requested visual pattern is not approved;
- an official logo or licensed image is required but unavailable;
- content will not fit the chosen medium without material editing;
- a diagram relationship is ambiguous;
- the requested output depends on unavailable tooling.

Do not substitute another brand, theme catalog, legacy generator, or fabricated
pattern.
