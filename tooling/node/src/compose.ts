import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname, resolve } from "node:path";
import YAML from "yaml";
import { loadBrandTokens } from "./brand/tokens.js";
import { assetCatalog } from "./catalog/catalog.js";
import { layoutDiagram } from "./diagram/layout.js";
import { renderDiagramSvg } from "./diagram/svg.js";
import { renderDocumentHtml } from "./render/html.js";
import { writeDocumentPptx } from "./render/pptx.js";
import { documentSpecSchema, type DocumentSpec } from "./schema/document.js";

export interface ComposeResult {
  outputDirectory: string;
  outputs: string[];
  spec: DocumentSpec;
}

export async function loadDocumentSpec(inputPath: string): Promise<DocumentSpec> {
  const source = await readFile(inputPath, "utf8");
  const raw = [".yaml", ".yml"].includes(extname(inputPath).toLowerCase())
    ? YAML.parse(source)
    : JSON.parse(source);
  return documentSpecSchema.parse(raw);
}

export async function composeDocument(
  inputPath: string,
  outputDirectory: string,
  root: string
): Promise<ComposeResult> {
  const spec = await loadDocumentSpec(inputPath);
  const tokens = await loadBrandTokens(root);
  const absoluteOutput = resolve(outputDirectory);
  await mkdir(absoluteOutput, { recursive: true });
  const outputs: string[] = [];

  if (spec.outputs.includes("html")) {
    const path = resolve(absoluteOutput, `${spec.artifact.id}.html`);
    await writeFile(path, await renderDocumentHtml(spec, tokens, root), "utf8");
    outputs.push(path);
  }

  if (spec.outputs.includes("svg")) {
    for (const section of spec.sections) {
      if (section.type !== "diagram") continue;
      const path = resolve(absoluteOutput, `${section.diagram.id}.svg`);
      await writeFile(
        path,
        renderDiagramSvg(layoutDiagram(section.diagram), tokens),
        "utf8"
      );
      outputs.push(path);
    }
  }

  if (spec.outputs.includes("pptx")) {
    const path = resolve(absoluteOutput, `${spec.artifact.id}.pptx`);
    await writeDocumentPptx(spec, tokens, path, root);
    outputs.push(path);
  }

  const patternIds = [...new Set(spec.sections.map((section) => section.pattern))];
  const trace = {
    generatedAt: new Date().toISOString(),
    input: basename(inputPath),
    artifact: spec.artifact,
    sources: spec.sources,
    patterns: patternIds.map((id) => ({
      id,
      evidence: assetCatalog[id].evidence
    })),
    outputs: outputs.map((path) => basename(path)),
    optionalTooling: "Node composer used",
    checks: ["schema", "canonical tokens", "pattern admission"]
  };
  const traceJson = resolve(absoluteOutput, "build-trace.json");
  await writeFile(traceJson, `${JSON.stringify(trace, null, 2)}\n`, "utf8");
  outputs.push(traceJson);

  const traceMarkdown = resolve(absoluteOutput, "build-trace.md");
  await writeFile(
    traceMarkdown,
    `# Build trace

- Artifact: ${spec.artifact.title}
- Input: \`${basename(inputPath)}\`
- Sources: ${spec.sources.map((source) => source.label).join("; ")}
- Patterns: ${patternIds.map((id) => `\`${id}\``).join(", ")}
- Outputs: ${outputs.map((path) => `\`${basename(path)}\``).join(", ")}
- Optional tooling: Node composer used
- Checks: schema, canonical tokens, pattern admission
`,
    "utf8"
  );
  outputs.push(traceMarkdown);

  return { outputDirectory: absoluteOutput, outputs, spec };
}
