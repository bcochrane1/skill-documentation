import { z } from "zod";

export const patternIdSchema = z.enum([
  "faceted-hero",
  "alternating-section",
  "navy-closing",
  "bold-number-grid",
  "accent-card-grid",
  "circular-icon-grid",
  "navy-foundation-band",
  "adr-explorer",
  "svg-architecture",
  "layered-architecture",
  "review-gate-flow",
  "chevron-roadmap"
]);

export const diagramFamilySchema = z.enum([
  "system-context",
  "layered-architecture",
  "component-container",
  "data-flow",
  "sequence",
  "process-workflow",
  "roadmap",
  "operating-model",
  "governance",
  "review-gate"
]);

export const diagramNodeSchema = z.object({
  id: z.string().regex(/^[a-zA-Z][a-zA-Z0-9_-]*$/),
  label: z.string().min(1),
  description: z.string().optional(),
  kind: z
    .enum([
      "primary",
      "supporting",
      "external",
      "review",
      "foundation",
      "output",
      "phase"
    ])
    .default("supporting"),
  group: z.string().optional(),
  layer: z.string().optional(),
  lane: z.string().optional(),
  order: z.number().int().nonnegative().optional()
});

export const diagramEdgeSchema = z.object({
  id: z.string().optional(),
  from: z.string(),
  to: z.string(),
  label: z.string().optional(),
  kind: z
    .enum(["flow", "data", "control", "feedback", "dependency"])
    .default("flow"),
  dashed: z.boolean().default(false)
});

export const diagramGroupSchema = z.object({
  id: z.string(),
  label: z.string(),
  kind: z.enum(["boundary", "layer", "lane"]).default("boundary"),
  order: z.number().int().nonnegative().optional()
});

export const diagramSpecSchema = z
  .object({
    id: z.string().regex(/^[a-zA-Z][a-zA-Z0-9_-]*$/),
    family: diagramFamilySchema,
    title: z.string().min(1),
    subtitle: z.string().optional(),
    orientation: z.enum(["left-to-right", "top-to-bottom"]).default("top-to-bottom"),
    nodes: z.array(diagramNodeSchema).min(2),
    edges: z.array(diagramEdgeSchema).default([]),
    groups: z.array(diagramGroupSchema).default([]),
    annotations: z
      .array(
        z.object({
          label: z.string(),
          nodeId: z.string().optional(),
          tone: z.enum(["info", "attention", "success"]).default("info")
        })
      )
      .default([]),
    layout: z
      .object({
        width: z.number().min(640).max(1920).default(1200),
        height: z.number().min(360).max(1200).default(680),
        nodeWidth: z.number().min(120).max(360).default(210),
        nodeHeight: z.number().min(56).max(180).default(88),
        gapX: z.number().min(16).max(160).default(52),
        gapY: z.number().min(16).max(160).default(64)
      })
      .default({
        width: 1200,
        height: 680,
        nodeWidth: 210,
        nodeHeight: 88,
        gapX: 52,
        gapY: 64
      })
  })
  .superRefine((diagram, context) => {
    const nodeIds = new Set(diagram.nodes.map((node) => node.id));
    const groupIds = new Set(diagram.groups.map((group) => group.id));

    for (const edge of diagram.edges) {
      if (!nodeIds.has(edge.from)) {
        context.addIssue({
          code: "custom",
          message: `Edge source "${edge.from}" is not a diagram node`
        });
      }
      if (!nodeIds.has(edge.to)) {
        context.addIssue({
          code: "custom",
          message: `Edge target "${edge.to}" is not a diagram node`
        });
      }
    }

    for (const node of diagram.nodes) {
      if (node.group && !groupIds.has(node.group)) {
        context.addIssue({
          code: "custom",
          message: `Node "${node.id}" references unknown group "${node.group}"`
        });
      }
    }
  });

const contentItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  label: z.string().optional(),
  accent: z.enum(["navy", "blue", "cyan", "orange"]).optional()
});

const heroSectionSchema = z.object({
  id: z.string(),
  type: z.literal("hero"),
  pattern: z.literal("faceted-hero"),
  eyebrow: z.string().optional(),
  title: z.string().min(1),
  lede: z.string().min(1)
});

const proseSectionSchema = z.object({
  id: z.string(),
  type: z.literal("prose"),
  pattern: z.literal("alternating-section"),
  title: z.string().min(1),
  eyebrow: z.string().optional(),
  body: z.array(z.string().min(1)).min(1),
  alternate: z.boolean().default(false)
});

const collectionSectionSchema = z.object({
  id: z.string(),
  type: z.literal("collection"),
  pattern: z.enum(["bold-number-grid", "accent-card-grid", "circular-icon-grid"]),
  title: z.string().min(1),
  eyebrow: z.string().optional(),
  introduction: z.string().optional(),
  items: z.array(contentItemSchema).min(2).max(12),
  alternate: z.boolean().default(false)
});

const foundationSectionSchema = z.object({
  id: z.string(),
  type: z.literal("foundation"),
  pattern: z.literal("navy-foundation-band"),
  title: z.string().min(1),
  introduction: z.string().optional(),
  items: z.array(contentItemSchema).min(2).max(6),
  trustStatement: z.string().optional()
});

const diagramSectionSchema = z.object({
  id: z.string(),
  type: z.literal("diagram"),
  pattern: z.enum([
    "svg-architecture",
    "layered-architecture",
    "review-gate-flow",
    "chevron-roadmap"
  ]),
  title: z.string().min(1),
  introduction: z.string().optional(),
  diagram: diagramSpecSchema,
  alternate: z.boolean().default(true)
});

const adrExplorerSectionSchema = z.object({
  id: z.string(),
  type: z.literal("adr-explorer"),
  pattern: z.literal("adr-explorer"),
  title: z.string().min(1),
  introduction: z.string().optional(),
  decisions: z
    .array(
      z.object({
        id: z.string().regex(/^adr-[a-zA-Z0-9_-]+$/),
        title: z.string().min(1),
        status: z.enum(["proposed", "accepted", "deprecated", "superseded"]),
        date: z.string().date(),
        summary: z.string().min(1),
        context: z.array(z.string().min(1)).min(1),
        decision: z.array(z.string().min(1)).min(1),
        consequences: z.array(z.string().min(1)).min(1),
        source: z.string().min(1)
      })
    )
    .min(1)
});

const closingSectionSchema = z.object({
  id: z.string(),
  type: z.literal("closing"),
  pattern: z.literal("navy-closing"),
  title: z.string().default("Thank you."),
  contactName: z.string().optional(),
  contactRole: z.string().optional(),
  contactEmail: z.string().email().optional()
});

export const documentSectionSchema = z.discriminatedUnion("type", [
  heroSectionSchema,
  proseSectionSchema,
  collectionSectionSchema,
  foundationSectionSchema,
  diagramSectionSchema,
  adrExplorerSectionSchema,
  closingSectionSchema
]);

export const documentSpecSchema = z.object({
  version: z.literal("1.0"),
  artifact: z.object({
    id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
    title: z.string().min(1),
    subtitle: z.string().optional(),
    purpose: z.string().min(1),
    audience: z.string().min(1),
    confidentiality: z
      .enum(["public", "internal", "confidential"])
      .default("internal"),
    author: z.string().optional(),
    date: z.string().date(),
    copyrightYear: z.number().int().min(2020).max(2100)
  }),
  sources: z
    .array(
      z.object({
        id: z.string(),
        label: z.string(),
        path: z.string().optional(),
        url: z.string().url().optional()
      })
    )
    .min(1),
  outputs: z
    .array(z.enum(["html", "svg", "pptx"]))
    .min(1)
    .default(["html"]),
  sections: z.array(documentSectionSchema).min(2)
});

export type PatternId = z.infer<typeof patternIdSchema>;
export type DiagramSpec = z.infer<typeof diagramSpecSchema>;
export type DiagramNode = z.infer<typeof diagramNodeSchema>;
export type DiagramEdge = z.infer<typeof diagramEdgeSchema>;
export type DocumentSpec = z.infer<typeof documentSpecSchema>;
export type DocumentSection = z.infer<typeof documentSectionSchema>;
