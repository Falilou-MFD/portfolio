import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

test("preview build adds noindex, production build does not", async () => {
  try {
    execFileSync(process.execPath, ["scripts/build.mjs", "--preview"], { cwd: root });
    const preview = await readFile(path.join(dist, "fr/index.html"), "utf8");
    assert.match(preview, /name="robots" content="noindex, nofollow"/);
  } finally {
    execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: root });
  }
  const production = await readFile(path.join(dist, "fr/index.html"), "utf8");
  assert.doesNotMatch(production, /name="robots" content="noindex, nofollow"/);
});
