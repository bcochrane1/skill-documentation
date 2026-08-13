import type { BrandTokens } from "../brand/tokens.js";
import type { LayoutDiagram, LayoutNode, Point } from "./layout.js";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrapText(value: string, maxCharacters: number): string[] {
  const words = value.split(/\s+/);
  const lines: string[] = [];
  let line = "";

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxCharacters && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function pathFromPoints(points: Point[]): string {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
}

function nodeColors(node: LayoutNode, tokens: BrandTokens): {
  fill: string;
  stroke: string;
  title: string;
  body: string;
} {
  switch (node.kind) {
    case "primary":
    case "foundation":
      return {
        fill: tokens.colors.navy,
        stroke: tokens.colors.navy,
        title: tokens.colors.white,
        body: tokens.colors.cyan
      };
    case "review":
      return {
        fill: tokens.colors.white,
        stroke: tokens.colors.orange,
        title: tokens.colors.navy,
        body: tokens.colors.charcoal
      };
    case "external":
      return {
        fill: tokens.colors.smoke,
        stroke: tokens.colors.blue,
        title: tokens.colors.navy,
        body: tokens.colors.charcoal
      };
    case "output":
      return {
        fill: tokens.colors.cyan,
        stroke: tokens.colors.blue,
        title: tokens.colors.navy,
        body: tokens.colors.navy
      };
    case "phase":
      return {
        fill: tokens.colors.blue,
        stroke: tokens.colors.navy,
        title: tokens.colors.white,
        body: tokens.colors.white
      };
    default:
      return {
        fill: tokens.colors.white,
        stroke: tokens.colors.smoke,
        title: tokens.colors.navy,
        body: tokens.colors.charcoal
      };
  }
}

function renderNode(node: LayoutNode, tokens: BrandTokens): string {
  const colors = nodeColors(node, tokens);
  const titleLines = wrapText(node.label, Math.max(16, Math.floor(node.width / 10)));
  const descriptionLines = node.description
    ? wrapText(node.description, Math.max(22, Math.floor(node.width / 7.4)))
    : [];
  const titleStart = node.y + (descriptionLines.length > 0 ? 28 : node.height / 2 + 5);

  return `
    <g class="ks-node ks-node--${node.kind}" data-node-id="${escapeXml(node.id)}">
      <rect x="${node.x}" y="${node.y}" width="${node.width}" height="${node.height}"
        rx="8" fill="${colors.fill}" stroke="${colors.stroke}" stroke-width="${node.kind === "review" ? 2 : 1.25}"/>
      <rect x="${node.x}" y="${node.y}" width="${node.width}" height="4"
        rx="2" fill="${node.kind === "review" ? tokens.colors.orange : tokens.colors.cyan}"/>
      <text class="ks-node-title" x="${node.x + node.width / 2}" y="${titleStart}"
        text-anchor="middle" fill="${colors.title}">
        ${titleLines
          .map(
            (line, index) =>
              `<tspan x="${node.x + node.width / 2}" dy="${index === 0 ? 0 : 17}">${escapeXml(line)}</tspan>`
          )
          .join("")}
      </text>
      ${
        descriptionLines.length > 0
          ? `<text class="ks-node-body" x="${node.x + node.width / 2}" y="${node.y + node.height - 25}"
              text-anchor="middle" fill="${colors.body}">
              ${descriptionLines
                .slice(0, 2)
                .map(
                  (line, index) =>
                    `<tspan x="${node.x + node.width / 2}" dy="${index === 0 ? 0 : 14}">${escapeXml(line)}</tspan>`
                )
                .join("")}
            </text>`
          : ""
      }
    </g>`;
}

export function renderDiagramSvg(layout: LayoutDiagram, tokens: BrandTokens): string {
  const kinds = [...new Set(layout.nodes.map((node) => node.kind))];
  const legendY = layout.height - 26;

  return `<svg xmlns="http://www.w3.org/2000/svg" role="img"
    aria-labelledby="${layout.spec.id}-title ${layout.spec.id}-desc"
    viewBox="0 0 ${layout.width} ${layout.height}"
    data-diagram-id="${escapeXml(layout.spec.id)}"
    data-diagram-family="${layout.spec.family}">
  <title id="${layout.spec.id}-title">${escapeXml(layout.spec.title)}</title>
  <desc id="${layout.spec.id}-desc">${escapeXml(
    layout.spec.subtitle ?? `${layout.spec.family} diagram with ${layout.nodes.length} nodes`
  )}</desc>
  <defs>
    <marker id="${layout.spec.id}-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4.5"
      orient="auto" markerUnits="strokeWidth">
      <path d="M0,0 L9,4.5 L0,9 Z" fill="${tokens.colors.blue}"/>
    </marker>
    <pattern id="${layout.spec.id}-topo" width="180" height="120" patternUnits="userSpaceOnUse">
      <path d="M-10 70 Q35 15 85 55 T190 45" fill="none"
        stroke="${tokens.colors.navy}" stroke-opacity=".07" stroke-width="1.2"/>
      <path d="M-20 100 Q25 50 80 88 T200 78" fill="none"
        stroke="${tokens.colors.navy}" stroke-opacity=".05" stroke-width="1"/>
    </pattern>
  </defs>
  <style>
    .ks-diagram-title{font:700 28px Inter,Arial,sans-serif;fill:${tokens.colors.navy}}
    .ks-diagram-subtitle{font:400 14px "Source Sans Pro",Arial,sans-serif;fill:${tokens.colors.charcoal}}
    .ks-node-title{font:700 14px Inter,Arial,sans-serif}
    .ks-node-body{font:400 11px "Source Sans Pro",Arial,sans-serif}
    .ks-edge{fill:none;stroke:${tokens.colors.blue};stroke-width:2}
    .ks-edge-label{font:600 10px "Source Sans Pro",Arial,sans-serif;fill:${tokens.colors.charcoal}}
    .ks-group-label{font:700 11px Inter,Arial,sans-serif;fill:${tokens.colors.blue};letter-spacing:.08em}
    .ks-legend{font:600 10px "Source Sans Pro",Arial,sans-serif;fill:${tokens.colors.charcoal}}
  </style>
  <rect width="${layout.width}" height="${layout.height}" rx="8" fill="${tokens.colors.white}"/>
  <rect width="${layout.width}" height="${layout.height}" rx="8" fill="url(#${layout.spec.id}-topo)"/>
  <text class="ks-diagram-title" x="48" y="48">${escapeXml(layout.spec.title)}</text>
  ${
    layout.spec.subtitle
      ? `<text class="ks-diagram-subtitle" x="48" y="72">${escapeXml(layout.spec.subtitle)}</text>`
      : ""
  }
  <g class="ks-groups">
    ${layout.groups
      .map(
        (group) => `<g data-group-id="${escapeXml(group.id)}">
      <rect x="${group.x}" y="${group.y}" width="${group.width}" height="${group.height}"
        rx="10" fill="${tokens.colors.smoke}" fill-opacity=".52"
        stroke="${tokens.colors.blue}" stroke-opacity=".28" stroke-dasharray="${group.kind === "boundary" ? "6 5" : "0"}"/>
      <text class="ks-group-label" x="${group.x + 12}" y="${group.y + 18}">${escapeXml(group.label.toUpperCase())}</text>
    </g>`
      )
      .join("")}
  </g>
  <g class="ks-edges">
    ${layout.edges
      .map((edge) => {
        const longestSegment = edge.points.slice(1).reduce(
          (longest, point, index) => {
            const start = edge.points[index]!;
            const length = Math.abs(point.x - start.x) + Math.abs(point.y - start.y);
            return length > longest ? length : longest;
          },
          0
        );
        const labelWidth = Math.min(
          Math.max(54, (edge.label?.length ?? 0) * 6.4 + 18),
          Math.max(54, longestSegment - 10)
        );
        return `<g data-edge-id="${escapeXml(edge.id)}" data-edge-from="${escapeXml(
          edge.from
        )}" data-edge-to="${escapeXml(edge.to)}">
      <path class="ks-edge" d="${pathFromPoints(edge.points)}"
        ${edge.dashed || edge.kind === "feedback" ? 'stroke-dasharray="6 5"' : ""}
        ${edge.kind === "feedback" ? `stroke="${tokens.colors.orange}"` : ""}
        marker-end="url(#${layout.spec.id}-arrow)"/>
      ${
        edge.label
          ? `<rect x="${edge.labelPoint.x - labelWidth / 2}" y="${edge.labelPoint.y - 12}" width="${labelWidth}" height="18"
              rx="9" fill="${tokens.colors.white}"/>
            <text class="ks-edge-label" x="${edge.labelPoint.x}" y="${edge.labelPoint.y + 1}"
              text-anchor="middle">${escapeXml(edge.label)}</text>`
          : ""
      }
    </g>`;
      })
      .join("")}
  </g>
  <g class="ks-nodes">
    ${layout.nodes.map((node) => renderNode(node, tokens)).join("")}
  </g>
  <g class="ks-annotations">
    ${layout.spec.annotations
      .map((annotation, index) => {
        const node = annotation.nodeId
          ? layout.nodes.find((candidate) => candidate.id === annotation.nodeId)
          : undefined;
        const x = node ? node.x + node.width - 8 : 48 + index * 180;
        const y = node ? node.y - 10 : 96;
        if (annotation.tone === "attention") {
          const width = Math.max(74, annotation.label.length * 6.4 + 20);
          const left = node ? x - width : x;
          return `<rect x="${left}" y="${y - 14}" width="${width}" height="20" rx="10"
              fill="${tokens.colors.white}" stroke="${tokens.colors.orange}" stroke-width="1.5"/>
            <text x="${left + width / 2}" y="${y}" text-anchor="middle"
              font-family="Inter,Arial,sans-serif" font-size="10" font-weight="700"
              fill="${tokens.colors.navy}">${escapeXml(annotation.label)}</text>`;
        }
        return `<text x="${x}" y="${y}" text-anchor="${node ? "end" : "start"}"
          font-family="Inter,Arial,sans-serif" font-size="10" font-weight="700"
          fill="${tokens.colors.blue}">${escapeXml(annotation.label)}</text>`;
      })
      .join("")}
  </g>
  <g class="ks-legend">
    ${kinds
      .map((kind, index) => {
        const colors = nodeColors({ kind } as LayoutNode, tokens);
        const x = 48 + index * 145;
        return `<rect x="${x}" y="${legendY - 10}" width="10" height="10" rx="2" fill="${colors.fill}" stroke="${colors.stroke}"/>
          <text class="ks-legend" x="${x + 16}" y="${legendY - 1}">${escapeXml(kind.replace("-", " "))}</text>`;
      })
      .join("")}
  </g>
</svg>`;
}
