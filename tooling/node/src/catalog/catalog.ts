import type { PatternId } from "../schema/document.js";

export type Renderer = "html" | "svg" | "pptx";

export interface AssetDefinition {
  id: PatternId;
  category: "page" | "collection" | "diagram";
  renderers: readonly Renderer[];
  evidence: readonly string[];
  requiredTraits: readonly string[];
}

const solutionReference =
  "reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html";
const ecosystemReference =
  "reference/shipped/ai-forward-delivery-ecosystem-architecture-2026-08-08.html";
const brandDeck = "branding/source/Kicksaw Blank Brand Template.pdf";

export const assetCatalog: Record<PatternId, AssetDefinition> = {
  "faceted-hero": {
    id: "faceted-hero",
    category: "page",
    renderers: ["html", "pptx"],
    evidence: [`${brandDeck}#pages=1-2`, solutionReference],
    requiredTraits: ["navy field", "topographic texture", "cyan/blue facets"]
  },
  "alternating-section": {
    id: "alternating-section",
    category: "page",
    renderers: ["html", "pptx"],
    evidence: [solutionReference],
    requiredTraits: ["clean white section", "textured smoke alternate"]
  },
  "navy-closing": {
    id: "navy-closing",
    category: "page",
    renderers: ["html", "pptx"],
    evidence: [`${brandDeck}#pages=59-62`, solutionReference],
    requiredTraits: ["navy field", "approved icon", "restrained contact details"]
  },
  "bold-number-grid": {
    id: "bold-number-grid",
    category: "collection",
    renderers: ["html", "pptx"],
    evidence: [`${brandDeck}#pages=4,12,14-15,42`, solutionReference],
    requiredTraits: ["two-digit numerals", "short rules", "clear hierarchy"]
  },
  "accent-card-grid": {
    id: "accent-card-grid",
    category: "collection",
    renderers: ["html", "pptx"],
    evidence: [`${brandDeck}#pages=18,35-39`, solutionReference, ecosystemReference],
    requiredTraits: ["quiet border", "top accent", "8px radius", "subtle shadow"]
  },
  "circular-icon-grid": {
    id: "circular-icon-grid",
    category: "collection",
    renderers: ["html", "pptx"],
    evidence: [`${brandDeck}#pages=30-40`, ecosystemReference],
    requiredTraits: ["circular badges", "monoline icons", "compact cards"]
  },
  "navy-foundation-band": {
    id: "navy-foundation-band",
    category: "collection",
    renderers: ["html", "pptx"],
    evidence: [ecosystemReference],
    requiredTraits: ["navy field", "cyan texture", "translucent cards", "trust strip"]
  },
  "adr-explorer": {
    id: "adr-explorer",
    category: "collection",
    renderers: ["html", "pptx"],
    evidence: ["branding/BRAND.md#adr-explorer", "templates/adr-explorer.html"],
    requiredTraits: [
      "approved summary cards",
      "accessible right drawer",
      "mobile full-screen behavior",
      "expanded print content"
    ]
  },
  "svg-architecture": {
    id: "svg-architecture",
    category: "diagram",
    renderers: ["html", "svg", "pptx"],
    evidence: [solutionReference],
    requiredTraits: ["solid nodes", "routed connectors", "legend", "caption"]
  },
  "layered-architecture": {
    id: "layered-architecture",
    category: "diagram",
    renderers: ["html", "svg", "pptx"],
    evidence: [ecosystemReference],
    requiredTraits: ["labeled layers", "bus and drops", "mobile fallback"]
  },
  "review-gate-flow": {
    id: "review-gate-flow",
    category: "diagram",
    renderers: ["html", "svg", "pptx"],
    evidence: [solutionReference],
    requiredTraits: ["directional stages", "distinct review gate", "explicit rule"]
  },
  "chevron-roadmap": {
    id: "chevron-roadmap",
    category: "diagram",
    renderers: ["html", "svg", "pptx"],
    evidence: [`${brandDeck}#page=48`, solutionReference],
    requiredTraits: ["interlocking phases", "current marker", "stacked mobile form"]
  }
};

export function getAsset(id: PatternId): AssetDefinition {
  return assetCatalog[id];
}
