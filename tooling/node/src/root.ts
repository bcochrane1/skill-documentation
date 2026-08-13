import { existsSync } from "node:fs";
import { resolve } from "node:path";

export function repositoryRoot(cwd = process.cwd()): string {
  if (existsSync(resolve(cwd, "branding/BRAND.md"))) return cwd;
  const candidate = resolve(cwd, "../..");
  if (existsSync(resolve(candidate, "branding/BRAND.md"))) return candidate;
  throw new Error(
    "Could not locate branding/BRAND.md. Run from the repository root or tooling/node."
  );
}
