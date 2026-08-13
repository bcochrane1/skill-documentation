#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { repositoryRoot } from "../root.js";
import { validateArtifacts } from "./index.js";

const directory = process.argv[2];
if (!directory) {
  console.error("Usage: npm run validate -- <artifact-directory>");
  process.exit(1);
}

const root = repositoryRoot();
const absoluteDirectory = resolve(directory);
const result = await validateArtifacts(absoluteDirectory, root);
await writeFile(
  resolve(absoluteDirectory, "validation-report.json"),
  `${JSON.stringify(result, null, 2)}\n`,
  "utf8"
);

result.issues.forEach((issue) => {
  console.error(`${issue.severity.toUpperCase()} ${issue.file}: ${issue.message}`);
});
console.log(`${result.status.toUpperCase()}: ${result.checks.length} validation groups`);
if (result.status === "fail") process.exit(1);
