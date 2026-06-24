#!/usr/bin/env node
/* validate.mjs — sanity-check the JSON-LD templates (zero dependencies).
   Checks each templates/*.json: valid JSON, has @context (schema.org),
   and has @type or @graph. Exits non-zero on any failure.
   Usage:  node validate.mjs
   Built by Flow.OS · https://flowos.digital · MIT */
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = join(dirname(fileURLToPath(import.meta.url)), "templates");
let failed = 0;

for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  try {
    const data = JSON.parse(readFileSync(join(dir, file), "utf8"));
    const ctx = data["@context"];
    if (!ctx) throw new Error("missing @context");
    if (typeof ctx === "string" && !ctx.includes("schema.org")) {
      throw new Error("@context is not schema.org");
    }
    if (!("@type" in data) && !("@graph" in data)) {
      throw new Error("missing @type or @graph");
    }
    console.log(`  ok    ${file}`);
  } catch (err) {
    failed++;
    console.error(`  FAIL  ${file} — ${err.message}`);
  }
}

console.log(failed ? `\n${failed} file(s) failed.` : `\nAll templates valid.`);
process.exit(failed ? 1 : 0);
