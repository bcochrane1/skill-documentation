import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { z } from "zod";
import { repositoryRoot } from "../root.js";
import { documentSpecSchema } from "./document.js";

const outputDirectory = resolve(repositoryRoot(), "schemas");
const outputPath = resolve(outputDirectory, "document.schema.json");

await mkdir(outputDirectory, { recursive: true });

const jsonSchema = z.toJSONSchema(documentSpecSchema, {
  target: "draft-2020-12",
  reused: "ref"
});

await writeFile(outputPath, `${JSON.stringify(jsonSchema, null, 2)}\n`, "utf8");
console.log(`Wrote ${outputPath}`);
