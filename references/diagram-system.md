# Diagram system

Diagrams are generated from a semantic model, then rendered in the requested
format. Content semantics must not depend on canvas coordinates.

## Families

### System context

Show one primary system, its people, external systems, and labeled
relationships. Place the primary system in navy; external systems use smoke
with blue borders.

### Layered architecture

Show labeled horizontal layers from interfaces through foundation to delivery
or outputs. Use a horizontal bus with vertical drops for fan-out. Use a dashed
margin rail with an elbow for feedback.

### Component/container

Show bounded groups and compact components. Use solid node fills for primary
containers and white cards for supporting components.

### Data flow

Emphasize direction, transformations, stores, and trust boundaries. Label flows
with the data or event being transferred, not generic verbs.

### Sequence

Use participants in a horizontal row, vertical lifelines, and ordered messages.
Keep labels short. Use orange only for exceptions, review, or decision points.

### Process/workflow

Use a left-to-right flow for short processes and top-to-bottom for long
workflows. Use explicit review gates and loop rails.

### Roadmap

Use interlocking chevrons for phases and an orange current-position marker.
Use stacked phase cards on narrow layouts.

### Operating model

Use lanes for roles or teams, a navy foundation band for shared capabilities,
and explicit handoffs between lanes.

### Governance

Use decision, review, policy, and evidence nodes. Distinguish controls with
labels and shape treatment; do not rely on color alone.

### Review gate

Use directional stages with a white/orange review node between working and
approved states. State the approval rule beneath the flow.

## Node vocabulary

- `primary`: navy fill, white title, cyan detail.
- `foundation`: navy fill or navy band, cyan detail.
- `supporting`: white fill, quiet border, navy title.
- `external`: smoke fill, blue border.
- `review`: white fill, orange border and title.
- `output`: cyan tint or cyan fill, navy title.
- `phase`: blue-to-navy progression with explicit phase number.

Every node needs a visible text label. Icons may support labels but never
replace them.

## Connectors

1. Prefer horizontal and vertical routes.
2. Use SVG `marker-end` with `orient="auto"` for any non-orthogonal route.
3. Terminate arrowheads at the target edge.
4. Route around unrelated nodes and group labels.
5. Place labels on a short straight segment with a white backing patch.
6. Use dashed orange routes for feedback or exception paths only.
7. Do not use a divider line as a substitute for a relationship.

## Responsive behavior

At 1200px and wider, show the full diagram.

Below 620px:

- replace multi-column fan-out with one vertical sequence;
- render nodes as ordered cards;
- include relationship labels in the card copy;
- hide desktop-only feedback rails only when equivalent text remains;
- never shrink SVG text below readable size.

## Multi-format parity

The SVG, embedded HTML, and PPTX renderings must preserve:

- node and relationship count;
- labels and annotations;
- direction and group membership;
- review/feedback semantics;
- legend categories.

PPTX uses native text, shapes, and connectors. Do not flatten the entire
diagram into a screenshot when editable output was requested.

## Review checklist

- No node overlap.
- No connector crosses an unrelated node.
- No floating arrowhead.
- No clipped or unreadable label.
- Meaning remains clear in grayscale.
- Mobile fallback communicates the same relationships.
- Diagram title and caption explain purpose, not merely subject.
