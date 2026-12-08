import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import {
  packExportName,
  packSlug,
  planNewPack,
  registerPack,
  writeNewPack,
} from "./new-pack.ts";

const stubRegistry = `import { examplePack } from "./packs/example/manifest.ts";
import { demoPack } from "./packs/demo/manifest.ts";

export const questionPacks = [demoPack, examplePack] as const;
`;

test("rejects reserved and invalid pack names", () => {
  assert.throws(() => packSlug("example"), /reserved/);
  assert.throws(() => packSlug("1night"), /slug/);
  assert.throws(() => packSlug("my--night"), /slug/);
  assert.equal(packSlug("quiz-night"), "quiz-night");
  assert.equal(packExportName("quiz-night"), "quizNightPack");
});

test("scaffolds a typed pack and registers it", () => {
  const root = mkdtempSync(path.join(tmpdir(), "byoq-pack-"));
  mkdirSync(path.join(root, "apps/api/src/questions"), { recursive: true });
  writeFileSync(path.join(root, "apps/api/src/questions/registry.ts"), stubRegistry);
  const plan = writeNewPack(root, "quiz-night");
  assert.equal(plan.version, "quiz-night-draft");
  const hello = readFileSync(plan.helloPath, "utf8");
  assert.match(hello, /choiceQuestion/);
  assert.match(hello, /id: "hello"/);
  const registry = readFileSync(
    path.join(root, "apps/api/src/questions/registry.ts"),
    "utf8",
  );
  assert.match(registry, /quizNightPack/);
  assert.match(
    registry,
    /export const questionPacks = \[demoPack, examplePack, quizNightPack\] as const;/,
  );
  assert.throws(() => planNewPack(root, "quiz-night"), /already exists/);
});

test("registerPack refuses a second insert", () => {
  const once = registerPack(stubRegistry, {
    packId: "night",
    packExport: "nightPack",
    version: "night-draft",
    packDir: "/tmp",
    helloPath: "/tmp/hello.ts",
    manifestPath: "/tmp/manifest.ts",
  });
  assert.throws(
    () =>
      registerPack(once, {
        packId: "night",
        packExport: "nightPack",
        version: "night-draft",
        packDir: "/tmp",
        helloPath: "/tmp/hello.ts",
        manifestPath: "/tmp/manifest.ts",
      }),
    /already/,
  );
});
