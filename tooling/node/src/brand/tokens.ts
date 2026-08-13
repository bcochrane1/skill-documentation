import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { repositoryRoot } from "../root.js";

const requiredTokens = [
  "navy",
  "cyan",
  "blue",
  "orange",
  "smoke",
  "charcoal",
  "white"
] as const;

export type BrandColorName = (typeof requiredTokens)[number];
export type BrandColors = Record<BrandColorName, string>;

export interface BrandTokens {
  colors: BrandColors;
  gradients: Record<string, string>;
  spacing: readonly number[];
  radius: number;
  headingFont: string;
  bodyFont: string;
}

export async function loadBrandTokens(root = repositoryRoot()): Promise<BrandTokens> {
  const brandPath = resolve(root, "branding/BRAND.md");
  const brand = await readFile(brandPath, "utf8");
  const declarations = new Map<string, string>();
  const tokenPattern = /--ks-([a-z0-9-]+):\s*([^;]+);/gi;

  for (const match of brand.matchAll(tokenPattern)) {
    declarations.set(match[1]!, match[2]!.trim());
  }

  const missing = requiredTokens.filter((name) => !declarations.has(name));
  if (missing.length > 0) {
    throw new Error(`Canonical BRAND.md is missing required token(s): ${missing.join(", ")}`);
  }

  const colors = Object.fromEntries(
    requiredTokens.map((name) => [name, declarations.get(name)!])
  ) as BrandColors;

  const gradients = Object.fromEntries(
    [...declarations.entries()].filter(([name]) => name.startsWith("gradient-"))
  );

  return {
    colors,
    gradients,
    spacing: [4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96],
    radius: 8,
    headingFont: "Inter",
    bodyFont: "Source Sans Pro"
  };
}

export function renderCssVariables(tokens: BrandTokens): string {
  const colors = Object.entries(tokens.colors)
    .map(([name, value]) => `  --ks-${name}: ${value};`)
    .join("\n");
  const gradients = Object.entries(tokens.gradients)
    .map(([name, value]) => `  --ks-${name}: ${value};`)
    .join("\n");

  return `:root {\n${colors}${gradients ? `\n${gradients}` : ""}\n}`;
}

export function pptxColor(value: string): string {
  return value.replace(/^#/, "").toUpperCase();
}
