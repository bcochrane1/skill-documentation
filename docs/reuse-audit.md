# Legacy reuse audit

This project was initialized independently. The repositories below were
reviewed only to identify useful capabilities and failure modes:

- `/Users/brandoncochrane/Documents/skills-library`
- `/Users/brandoncochrane/Documents/wiki-architecture`

No legacy implementation, brand file, theme, generated artifact, or prose
workflow has been copied into this repository. The first release uses
clean-room implementations based on repository-local requirements.

## Decisions

### Visual audit script

- Candidate:
  `wiki-architecture/_skills/visual-inspector/scripts/visual-audit.js`
- Useful behavior: browser-side overflow, small-text, SVG bounds, and
  connector-through-node detection.
- Coupling/risk: global browser function, heuristic selectors, line-only SVG
  support, and no Kicksaw-specific contract.
- Decision: do not copy. Reimplement equivalent checks in Playwright against
  the new generated markup and diagram metadata.

### Browser acceptance workflow

- Candidate:
  `skills-library/web-design-and-ui/web-design-engineer/references/browser-acceptance.md`
- Useful behavior: explicit viewport contract, executable checks, screenshot
  review, and smallest-causal-repair loop.
- Coupling/risk: prose-only workflow and generic trigger policy.
- Decision: do not copy. Encode mandatory acceptance in project scripts and
  repository-local skill instructions.

### Repair policy

- Candidate:
  `skills-library/summary-documents/beautiful-article/references/repair-policy.md`
- Useful behavior: repair the smallest causal slice and record verification.
- Coupling/risk: article-specific paths and workflow terminology.
- Decision: retain the principle only; implement repository-local build traces
  and validation output.

### Critique rubric

- Candidate:
  `skills-library/web-design-and-ui/web-design-engineer/references/critique-guide.md`
- Useful behavior: hierarchy, craft, function, and medium-aware review.
- Coupling/risk: non-Kicksaw design philosophies and generic anti-patterns that
  conflict with the official Kicksaw system.
- Decision: do not copy. Quality rules come from `branding/BRAND.md`, with
  automated checks for measurable failures.

### Planning and content schemas

- Candidates: legacy article, board-deck, meeting, and API documentation
  planning schemas.
- Useful behavior: separate source facts, required content, audience, output
  purpose, and assets before rendering.
- Coupling/risk: document-type assumptions, non-Kicksaw themes, and
  project-specific paths.
- Decision: do not copy. Define one local `DocumentSpec` and `DiagramSpec`.

## Explicitly rejected sources

- Legacy Kicksaw recipes or token files: superseded by `branding/BRAND.md`.
- Legacy shipped-example copies: superseded by immutable files in
  `reference/shipped/`.
- Salesforce and MuleSoft templates, colors, slide systems, and diagrams.
- Editorial and video theme catalogs.
- Monolithic HTML deliverables as component source code.
- Staging slide collections and committed dependency trees.

## Future reuse gate

If legacy code is proposed later, record:

1. exact source file and lines,
2. license and provenance,
3. behavior that cannot be implemented more simply here,
4. required de-coupling changes,
5. explicit user approval, and
6. verification that no conflicting visual system enters the project.
