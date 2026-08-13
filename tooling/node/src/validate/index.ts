import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";
import JSZip from "jszip";
import { loadBrandTokens } from "../brand/tokens.js";

export interface ValidationIssue {
  severity: "error" | "warning";
  file: string;
  message: string;
}

export interface ValidationResult {
  status: "pass" | "fail";
  issues: ValidationIssue[];
  checks: string[];
}

const referenceChecksums = new Map([
  [
    "reference/shipped/ai-forward-delivery-solution-overview-v2-2026-08-08.html",
    "64f003415daa875c352683b39e873dfd5e9749ea0b38905336d0765e91fc59d8"
  ],
  [
    "reference/shipped/ai-forward-delivery-ecosystem-architecture-2026-08-08.html",
    "db642b95eb7ed07afe7d5c3578ec03f2478c99f729c930014646e01bc9b94cc0"
  ]
]);

function unresolvedPlaceholders(content: string): boolean {
  return /\{\{[^}]+\}\}|\[(?:Actual|Card|Capability|Concise|Decision|Diagram|External|Foundation|Item|One-sentence|Output|Primary|Purpose|Section|Short|Sourced)[^\]]*\]/i.test(
    content
  );
}

async function validateHtml(
  path: string,
  content: string,
  issues: ValidationIssue[]
): Promise<void> {
  const required = ["#043056", "#68D5F8", "#0B70B9", "#DD6443"];
  required.forEach((token) => {
    if (!content.toUpperCase().includes(token.toUpperCase())) {
      issues.push({ severity: "error", file: path, message: `Missing brand token ${token}` });
    }
  });
  if (/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/i.test(content)) {
    issues.push({
      severity: "error",
      file: path,
      message: "Self-contained HTML has an external runtime asset"
    });
  }
  if (!/Copyright © \d{4} Kicksaw/.test(content)) {
    issues.push({ severity: "error", file: path, message: "Missing Kicksaw copyright" });
  }
  if (unresolvedPlaceholders(content)) {
    issues.push({ severity: "error", file: path, message: "Unresolved template placeholder" });
  }
  if (!/<meta name="viewport"/i.test(content)) {
    issues.push({ severity: "error", file: path, message: "Missing responsive viewport" });
  }
}

async function validateSvg(
  path: string,
  content: string,
  issues: ValidationIssue[]
): Promise<void> {
  if (!/<title\b/.test(content) || !/<desc\b/.test(content)) {
    issues.push({ severity: "error", file: path, message: "SVG needs title and description" });
  }
  const edges = [...content.matchAll(/data-edge-from="([^"]+)" data-edge-to="([^"]+)"/g)];
  const nodeIds = new Set([...content.matchAll(/data-node-id="([^"]+)"/g)].map((match) => match[1]));
  for (const edge of edges) {
    if (!nodeIds.has(edge[1]) || !nodeIds.has(edge[2])) {
      issues.push({
        severity: "error",
        file: path,
        message: `Edge ${edge[1]} → ${edge[2]} references a missing node`
      });
    }
  }
  if (edges.length > 0 && !/marker-end=/.test(content)) {
    issues.push({ severity: "error", file: path, message: "Diagram edges lack arrow markers" });
  }
  if (unresolvedPlaceholders(content)) {
    issues.push({ severity: "error", file: path, message: "Unresolved template placeholder" });
  }
}

async function validatePptx(
  path: string,
  content: Buffer,
  issues: ValidationIssue[]
): Promise<void> {
  const zip = await JSZip.loadAsync(content);
  const presentation = await zip.file("ppt/presentation.xml")?.async("string");
  const slideFiles = Object.keys(zip.files).filter((name) =>
    /^ppt\/slides\/slide\d+\.xml$/.test(name)
  );
  if (!presentation || slideFiles.length === 0) {
    issues.push({ severity: "error", file: path, message: "PPTX structure is incomplete" });
    return;
  }
  const slideXml = (
    await Promise.all(slideFiles.map((name) => zip.file(name)!.async("string")))
  ).join("\n");
  if (!slideXml.includes("043056") || !slideXml.includes("0B70B9")) {
    issues.push({ severity: "error", file: path, message: "PPTX lacks core Kicksaw colors" });
  }
  if (unresolvedPlaceholders(slideXml)) {
    issues.push({ severity: "error", file: path, message: "PPTX has unresolved placeholders" });
  }
  if (!slideXml.includes("<a:t>")) {
    issues.push({ severity: "error", file: path, message: "PPTX contains no editable text" });
  }
}

async function validateReferenceChecksums(
  root: string,
  issues: ValidationIssue[]
): Promise<void> {
  for (const [relativePath, expected] of referenceChecksums) {
    const content = await readFile(resolve(root, relativePath));
    const actual = createHash("sha256").update(content).digest("hex");
    if (actual !== expected) {
      issues.push({
        severity: "error",
        file: relativePath,
        message: "Immutable shipped reference checksum changed"
      });
    }
  }
}

export async function validateArtifacts(
  directory: string,
  root: string
): Promise<ValidationResult> {
  await loadBrandTokens(root);
  const issues: ValidationIssue[] = [];
  const files = await readdir(directory);

  for (const file of files) {
    const path = resolve(directory, file);
    const extension = extname(file).toLowerCase();
    if (extension === ".html") {
      await validateHtml(file, await readFile(path, "utf8"), issues);
    } else if (extension === ".svg") {
      await validateSvg(file, await readFile(path, "utf8"), issues);
    } else if (extension === ".pptx") {
      await validatePptx(file, await readFile(path), issues);
    }
  }

  await validateReferenceChecksums(root, issues);
  return {
    status: issues.some((issue) => issue.severity === "error") ? "fail" : "pass",
    issues,
    checks: [
      "canonical brand tokens",
      "self-contained HTML",
      "source and copyright metadata",
      "SVG semantics",
      "editable PPTX structure",
      "immutable reference checksums"
    ]
  };
}
