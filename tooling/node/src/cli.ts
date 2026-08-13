#!/usr/bin/env node
import { resolve } from "node:path";
import { composeDocument } from "./compose.js";
import { repositoryRoot } from "./root.js";

function valueAfter(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

const args = process.argv.slice(2);
const input = args.find((argument) => !argument.startsWith("-"));

if (!input) {
  console.error(
    "Usage: npm run compose -- <spec.yaml> [--out <directory>] [--root <repository>]"
  );
  process.exit(1);
}

const root = resolve(valueAfter(args, "--root") ?? repositoryRoot());
const output = resolve(
  valueAfter(args, "--out") ?? resolve(root, "artifacts", "generated")
);

try {
  const result = await composeDocument(resolve(input), output, root);
  console.log(`Generated ${result.outputs.length} files in ${result.outputDirectory}`);
  result.outputs.forEach((file) => console.log(`- ${file}`));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
