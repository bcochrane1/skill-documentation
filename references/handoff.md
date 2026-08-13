# Handoff guide

## Use as a repository skill

Give the agent access to this folder and say:

```text
Use the Kicksaw Documenter skill in SKILL.md. Create [artifact] from [sources].
Output [formats] under artifacts/.
```

The agent must read `AGENTS.md`, `branding/BRAND.md`,
`patterns/README.md`, and the relevant shipped references.

## Install in an agent skill directory

Copy the complete repository, or a package containing `SKILL.md`, `AGENTS.md`,
`branding/`, `patterns/`, `references/`, `reference/`, and `templates/`, into
the platform's supported skill location. Keep the relative paths unchanged.

The skill is intentionally readable and executable by agents without Node,
npm, Python, Docker, or network access.

## Prompt examples

### Long-form document

```text
Use the Kicksaw Documenter skill to create a confidential HTML architecture
brief from requirements.md and current-state.md. Include a faceted hero,
numbered outcomes, layered architecture, governance cards, and sources.
```

### Diagram

```text
Create system-context and data-flow diagrams from architecture.md. Produce
standalone SVG and embedded responsive HTML. Do not infer missing systems or
relationships.
```

### ADR explorer

```text
Build a Kicksaw ADR explorer from decisions/*.md. Show summary cards and open
the complete selected ADR in the accessible right-side drawer.
```

### Deck

```text
Create a Kicksaw HTML deck from proposal.md using title, card-grid, diagram,
roadmap, and closing layouts. If optional PPTX tooling is available, also
export an editable Google Slides-compatible PPTX.
```

## Troubleshooting

### Output looks generically corporate

Check for the signature patterns: contour texture on navy/smoke, clean white
sections, faceted title geometry, progress treatment, two-digit sequences, and
approved card construction. Tokens alone are insufficient.

### Diagram looks like disconnected boxes

Re-read `references/diagram-system.md` and both shipped HTML examples. Draw
actual routed relationships, terminate arrowheads at targets, and add a
mobile-specific representation.

### Content does not fit

Do not shrink type below the medium's readable range. Reduce the number of
items, split the section/slide, or ask which content may be summarized.

### Requested pattern is absent

Stop and document the gap. Do not improvise. A repository owner must approve
the new pattern and its source before it enters the catalog.

### PPTX cannot be generated

Deliver HTML/SVG and record that optional PPTX tooling was unavailable. The
core skill remains complete without Node.

## New-pattern admission

1. Identify the unmet documentation need.
2. Cite an official brand source, shipped Kicksaw artifact, or explicit
   repository-owner approval.
3. Define visual, responsive, accessibility, and print behavior.
4. Add the rule to `branding/BRAND.md`.
5. Add source and requirements to `patterns/README.md`.
6. Add the agent-facing ID to `references/component-catalog.md`.
7. Add a reusable template.
8. Verify with neutral fixtures outside `reference/`.
