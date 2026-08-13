import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadBrandTokens } from "../src/brand/tokens.js";
import { assetCatalog } from "../src/catalog/catalog.js";
import { layoutDiagram } from "../src/diagram/layout.js";
import { renderDiagramSvg } from "../src/diagram/svg.js";
import { loadDocumentSpec } from "../src/compose.js";
import { repositoryRoot } from "../src/root.js";

const root = repositoryRoot();

describe("portable composition contracts", () => {
  it("extracts required colors from canonical BRAND.md", async () => {
    const tokens = await loadBrandTokens(root);
    expect(tokens.colors.navy).toBe("#043056");
    expect(tokens.colors.orange).toBe("#DD6443");
  });

  it("catalogs every pattern in the acceptance fixture", async () => {
    const spec = await loadDocumentSpec(resolve(root, "fixtures/acceptance.yaml"));
    for (const section of spec.sections) {
      expect(assetCatalog[section.pattern]).toBeDefined();
    }
  });

  it("lays out nodes and edge endpoints deterministically", async () => {
    const spec = await loadDocumentSpec(resolve(root, "fixtures/acceptance.yaml"));
    const section = spec.sections.find((item) => item.type === "diagram");
    expect(section?.type).toBe("diagram");
    if (!section || section.type !== "diagram") return;
    const first = layoutDiagram(section.diagram);
    const second = layoutDiagram(section.diagram);
    expect(second).toEqual(first);
    expect(first.nodes).toHaveLength(section.diagram.nodes.length);
    expect(first.edges).toHaveLength(section.diagram.edges.length);
  });

  it("keeps diagram labels distinct and feedback routes outside unrelated nodes", async () => {
    const spec = await loadDocumentSpec(resolve(root, "fixtures/acceptance.yaml"));
    const diagrams = spec.sections.filter((section) => section.type === "diagram");
    for (const section of diagrams) {
      if (section.type !== "diagram") continue;
      const layout = layoutDiagram(section.diagram);
      const labels = layout.edges
        .filter((edge) => edge.label)
        .map((edge) => `${Math.round(edge.labelPoint.x)}:${Math.round(edge.labelPoint.y)}`);
      expect(new Set(labels).size).toBe(labels.length);
      if (section.diagram.family === "review-gate") {
        for (const edge of layout.edges.filter((item) => item.label)) {
          const longestSegment = edge.points.slice(1).reduce((longest, point, index) => {
            const start = edge.points[index]!;
            return Math.max(
              longest,
              Math.abs(point.x - start.x) + Math.abs(point.y - start.y)
            );
          }, 0);
          expect(longestSegment).toBeGreaterThan(
            (edge.label?.length ?? 0) * 6.4 + 18
          );
        }
      }

      for (const edge of layout.edges.filter((item) => item.kind === "feedback")) {
        const finalPoint = edge.points.at(-1)!;
        const target = layout.nodes.find((node) => node.id === edge.to)!;
        const touchesTarget =
          finalPoint.x >= target.x &&
          finalPoint.x <= target.x + target.width &&
          finalPoint.y >= target.y &&
          finalPoint.y <= target.y + target.height;
        expect(touchesTarget).toBe(true);
      }
    }
  });

  it("uses navy text, not orange text, for review nodes on white", async () => {
    const spec = await loadDocumentSpec(resolve(root, "fixtures/acceptance.yaml"));
    const section = spec.sections.find(
      (item) => item.type === "diagram" && item.diagram.family === "review-gate"
    );
    expect(section?.type).toBe("diagram");
    if (!section || section.type !== "diagram") return;
    const tokens = await loadBrandTokens(root);
    const svg = renderDiagramSvg(layoutDiagram(section.diagram), tokens);
    expect(svg).toMatch(/ks-node--review[\s\S]*?ks-node-title[\s\S]*?fill="#043056"/);
  });

  it("keeps the core skill explicitly runtime independent", async () => {
    const skill = await readFile(resolve(root, "SKILL.md"), "utf8");
    const agents = await readFile(resolve(root, "AGENTS.md"), "utf8");
    expect(skill).toContain("Tooling strengthens the skill but is not required");
    expect(agents).toContain("without Node, npm");
  });
});
