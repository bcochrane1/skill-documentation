import type {
  DiagramEdge,
  DiagramNode,
  DiagramSpec
} from "../schema/document.js";

export interface Point {
  x: number;
  y: number;
}

export interface LayoutNode extends DiagramNode {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LayoutEdge extends DiagramEdge {
  id: string;
  points: Point[];
  labelPoint: Point;
}

export interface LayoutGroup {
  id: string;
  label: string;
  kind: "boundary" | "layer" | "lane";
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LayoutDiagram {
  spec: DiagramSpec;
  width: number;
  height: number;
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  groups: LayoutGroup[];
}

function effectiveOrientation(spec: DiagramSpec): DiagramSpec["orientation"] {
  if (
    ["sequence", "process-workflow", "roadmap", "review-gate", "data-flow"].includes(
      spec.family
    )
  ) {
    return "left-to-right";
  }
  if (
    ["layered-architecture", "operating-model", "governance"].includes(spec.family)
  ) {
    return "top-to-bottom";
  }
  return spec.orientation;
}

function ranksFor(spec: DiagramSpec): Map<string, number> {
  const ranks = new Map(spec.nodes.map((node) => [node.id, 0]));
  const incoming = new Map(spec.nodes.map((node) => [node.id, 0]));
  const outgoing = new Map(spec.nodes.map((node) => [node.id, [] as string[]]));

  for (const edge of spec.edges.filter((item) => item.kind !== "feedback")) {
    incoming.set(edge.to, (incoming.get(edge.to) ?? 0) + 1);
    outgoing.get(edge.from)?.push(edge.to);
  }

  const queue = spec.nodes
    .filter((node) => (incoming.get(node.id) ?? 0) === 0)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((node) => node.id);

  for (let index = 0; index < queue.length; index += 1) {
    const current = queue[index]!;
    for (const target of outgoing.get(current) ?? []) {
      ranks.set(target, Math.max(ranks.get(target) ?? 0, (ranks.get(current) ?? 0) + 1));
      incoming.set(target, (incoming.get(target) ?? 1) - 1);
      if (incoming.get(target) === 0) queue.push(target);
    }
  }

  return ranks;
}

function groupedRanks(spec: DiagramSpec): Map<string, number> {
  const explicitValues = spec.nodes.map((node) => node.layer ?? node.lane).filter(Boolean);
  if (explicitValues.length === 0) return ranksFor(spec);

  const groupOrder = new Map(
    spec.groups
      .slice()
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((group, index) => [group.id, index])
  );
  const discovered: string[] = [];

  for (const node of spec.nodes) {
    const key = node.layer ?? node.lane;
    if (key && !discovered.includes(key)) discovered.push(key);
  }

  return new Map(
    spec.nodes.map((node) => {
      const key = node.layer ?? node.lane;
      return [node.id, key ? (groupOrder.get(key) ?? discovered.indexOf(key)) : 0];
    })
  );
}

function routeEdge(
  edge: DiagramEdge,
  from: LayoutNode,
  to: LayoutNode,
  orientation: DiagramSpec["orientation"],
  index: number
): LayoutEdge {
  const feedbackOffset = 30 + index * 8;
  let points: Point[];

  if (edge.kind === "feedback") {
    if (orientation === "left-to-right") {
      const railY = Math.max(from.y + from.height, to.y + to.height) + feedbackOffset;
      points = [
        { x: from.x + from.width / 2, y: from.y + from.height },
        { x: from.x + from.width / 2, y: railY },
        { x: to.x + to.width / 2, y: railY },
        { x: to.x + to.width / 2, y: to.y + to.height }
      ];
    } else {
      const right = Math.max(from.x + from.width, to.x + to.width) + feedbackOffset;
      points = [
        { x: from.x + from.width, y: from.y + from.height / 2 },
        { x: right, y: from.y + from.height / 2 },
        { x: right, y: to.y + to.height / 2 },
        { x: to.x + to.width, y: to.y + to.height / 2 }
      ];
    }
  } else if (orientation === "left-to-right") {
    const start = { x: from.x + from.width, y: from.y + from.height / 2 };
    const end = { x: to.x, y: to.y + to.height / 2 };
    if (Math.abs(start.y - end.y) < 1) {
      points = [start, end];
    } else {
      const middleX = start.x + (end.x - start.x) / 2;
      points = [
        start,
        { x: middleX, y: start.y },
        { x: middleX, y: end.y },
        end
      ];
    }
  } else {
    const start = { x: from.x + from.width / 2, y: from.y + from.height };
    const end = { x: to.x + to.width / 2, y: to.y };
    if (Math.abs(start.x - end.x) < 1) {
      points = [start, end];
    } else {
      const middleY = start.y + (end.y - start.y) / 2;
      points = [
        start,
        { x: start.x, y: middleY },
        { x: end.x, y: middleY },
        end
      ];
    }
  }

  const segments = points.slice(1).map((point, segmentIndex) => {
    const start = points[segmentIndex]!;
    return {
      start,
      end: point,
      length: Math.abs(point.x - start.x) + Math.abs(point.y - start.y)
    };
  });
  const labelSegment = segments.reduce((longest, segment) =>
    segment.length > longest.length ? segment : longest
  );
  return {
    ...edge,
    id: edge.id ?? `${edge.from}-${edge.to}-${index}`,
    points,
    labelPoint: {
      x: (labelSegment.start.x + labelSegment.end.x) / 2,
      y: (labelSegment.start.y + labelSegment.end.y) / 2 - 8
    }
  };
}

export function layoutDiagram(spec: DiagramSpec): LayoutDiagram {
  const orientation = effectiveOrientation(spec);
  const ranks = groupedRanks(spec);
  const rankValues = [...new Set(ranks.values())].sort((a, b) => a - b);
  const top = 122;
  const side = 76;
  const bottom = 62;
  const availableWidth = spec.layout.width - side * 2;
  const availableHeight = spec.layout.height - top - bottom;
  const minimumRankGap = Math.max(spec.layout.gapX, 142);
  const nodeWidth = Math.min(
    spec.layout.nodeWidth,
    orientation === "left-to-right"
      ? Math.max(
          130,
          (availableWidth - minimumRankGap * Math.max(0, rankValues.length - 1)) /
            Math.max(1, rankValues.length)
        )
      : spec.layout.nodeWidth
  );

  const nodes: LayoutNode[] = [];

  for (const [rankIndex, rank] of rankValues.entries()) {
    const members = spec.nodes
      .filter((node) => ranks.get(node.id) === rank)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    for (const [memberIndex, node] of members.entries()) {
      if (orientation === "left-to-right") {
        const rankGap =
          rankValues.length > 1
            ? (availableWidth - nodeWidth * rankValues.length) / (rankValues.length - 1)
            : 0;
        const totalMemberHeight =
          members.length * spec.layout.nodeHeight +
          Math.max(0, members.length - 1) * spec.layout.gapY;
        nodes.push({
          ...node,
          x: side + rankIndex * (nodeWidth + rankGap),
          y:
            top +
            (availableHeight - totalMemberHeight) / 2 +
            memberIndex * (spec.layout.nodeHeight + spec.layout.gapY),
          width: nodeWidth,
          height: spec.layout.nodeHeight
        });
      } else {
        const rowHeight = availableHeight / Math.max(1, rankValues.length);
        const totalMemberWidth =
          members.length * nodeWidth + Math.max(0, members.length - 1) * spec.layout.gapX;
        nodes.push({
          ...node,
          x:
            side +
            (availableWidth - totalMemberWidth) / 2 +
            memberIndex * (nodeWidth + spec.layout.gapX),
          y: top + rankIndex * rowHeight + (rowHeight - spec.layout.nodeHeight) / 2,
          width: nodeWidth,
          height: spec.layout.nodeHeight
        });
      }
    }
  }

  const byId = new Map(nodes.map((node) => [node.id, node]));
  const edges = spec.edges.flatMap((edge, index) => {
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    return from && to ? [routeEdge(edge, from, to, orientation, index)] : [];
  });

  const groups: LayoutGroup[] = spec.groups.flatMap((group) => {
    const members = nodes.filter(
      (node) => node.group === group.id || node.layer === group.id || node.lane === group.id
    );
    if (members.length === 0) return [];
    const padding = 20;
    const left = Math.min(...members.map((node) => node.x)) - padding;
    const right = Math.max(...members.map((node) => node.x + node.width)) + padding;
    const groupTop = Math.min(...members.map((node) => node.y)) - 34;
    const groupBottom = Math.max(...members.map((node) => node.y + node.height)) + padding;
    return [
      {
        id: group.id,
        label: group.label,
        kind: group.kind,
        x: left,
        y: groupTop,
        width: right - left,
        height: groupBottom - groupTop
      }
    ];
  });

  return {
    spec,
    width: spec.layout.width,
    height: spec.layout.height,
    nodes,
    edges,
    groups
  };
}
