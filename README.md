# Kicksaw documentation system

A clean, self-contained foundation for producing Kicksaw-branded HTML pages,
diagrams, and decks from vetted source material and reusable patterns.

## Start here

No runtime or package installation is required for the core skill.

1. Give an agent access to this repository.
2. Ask it to use `SKILL.md`.
3. Provide the source material and requested artifact.
4. The agent reads the brand, references, catalog, and templates before
   generating output under `artifacts/`.

Example requests:

```text
Use the Kicksaw Documenter skill to turn these source files into a
self-contained client-facing HTML solution overview.
```

```text
Create a Kicksaw layered architecture diagram as standalone SVG and embedded
HTML. Use only relationships present in architecture.md.
```

```text
Build an ADR explorer with summary cards and a right-side detail drawer from
the ADR Markdown files in decisions/.
```

## Repository map

```text
branding/
  BRAND.md                 canonical operational brand reference
  assets/                  approved brand assets
  source/                  official source material
references/
  component-catalog.md     agent-selectable asset types
  diagram-system.md        semantic and visual diagram rules
  deck-system.md           deck layouts and Google Slides guidance
  quality-gates.md         required completion checks
reference/
  README.md                provenance and preservation rules
  shipped/                 immutable real shipped deliverables
patterns/
  README.md                approved pattern index with source links
templates/
  document-shell.html      zero-dependency HTML foundation
  adr-explorer.html        accessible ADR drawer pattern
SKILL.md                    portable agent workflow
AGENTS.md                   mandatory agent operating instructions
```

## What the skill produces

- Self-contained Kicksaw HTML documents
- Standalone and embedded SVG diagrams
- ADR explorers with selectable detail drawers
- HTML decks
- Editable PPTX for Google Slides when optional export tooling is available

HTML and SVG are text formats that agents can create directly from the supplied
templates. The skill does not require Node, npm, Python, Docker, or network
access.

## Optional tooling

Optional tooling may provide deterministic PPTX export, browser screenshots,
accessibility checks, and visual regression. It is an enhancement, not a
prerequisite. An agent without that tooling must still produce HTML/SVG and
state which optional exports or executable checks were not run.

See `tooling/node/README.md` when those optional capabilities are needed.

## Current status

- Official 62-page brand deck reviewed and preserved.
- Supplied icon-only mark preserved.
- Two shipped HTML artifacts preserved byte-for-byte.
- Canonical brand rules and initial source-backed pattern index created.
- Portable `SKILL.md`, agent references, document shell, and ADR explorer added.
- No generated examples or fabricated reference work included.

## Adding material

- Official brand sources go under `branding/source/`, followed by an update to
  `branding/BRAND.md`.
- Approved logo or font files go under `branding/assets/`.
- Confirmed shipped examples go under `reference/shipped/` and must be recorded
  in `reference/README.md` with a checksum.
- Reusable patterns must cite official or shipped evidence in
  `patterns/README.md`.
- Future generated output belongs under `artifacts/`, not `reference/`.
