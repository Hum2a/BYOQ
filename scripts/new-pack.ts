import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { projectRoot } from "./env-files.ts";

const reserved = new Set(["demo", "example", "kart-rehearsal"]);

export type NewPackPlan = {
  packId: string;
  packExport: string;
  version: string;
  packDir: string;
  helloPath: string;
  manifestPath: string;
};

export function packSlug(raw: string): string {
  const slug = raw.trim().toLowerCase();
  if (!/^[a-z][a-z0-9-]{0,47}$/.test(slug) || slug.includes("--")) {
    throw new Error(
      "Pack name must be a lowercase slug: start with a letter, then letters, digits or single hyphens (max 48).",
    );
  }
  if (reserved.has(slug)) {
    throw new Error(`"${slug}" is reserved. Pick another pack id.`);
  }
  return slug;
}

export function packExportName(slug: string): string {
  const camel = slug.replace(/-([a-z0-9])/g, (_, ch: string) => ch.toUpperCase());
  return `${camel}Pack`;
}

export function planNewPack(root: string, rawName: string): NewPackPlan {
  const packId = packSlug(rawName);
  const packDir = path.join(root, "apps/api/src/questions/packs", packId);
  if (existsSync(packDir)) {
    throw new Error(`Pack folder already exists: ${packDir}`);
  }
  return {
    packId,
    packExport: packExportName(packId),
    version: `${packId}-draft`,
    packDir,
    helloPath: path.join(packDir, "hello.ts"),
    manifestPath: path.join(packDir, "manifest.ts"),
  };
}

function helloSource(packId: string): string {
  return `import { choiceQuestion } from "../../authoring.ts";

/**
 * First question in the ${packId} pack.
 * Duplicate this file, change \`id\`, and register the export in manifest.ts.
 */
export const hello = choiceQuestion({
  id: "hello",
  title: "Hello",
  status: "ready",
  prompt: "Replace this with your first question.",
  instructions: "Pick one, then send.",
  options: [
    { id: "a", label: "Option A" },
    { id: "b", label: "Option B" },
    { id: "c", label: "Option C" },
    { id: "d", label: "Option D" },
  ],
  correctOption: { known: "a" },
  explanation: "You chose the stand-in answer. Edit this file.",
  notes: "Scaffolded by npm run new-pack. Speakers and party names live in party-config.ts.",
});
`;
}

function manifestSource(plan: NewPackPlan): string {
  return `import type { QuestionPack } from "../../definition.ts";
import { hello } from "./hello.ts";

/** Draft pack scaffolded from the example workflow. Edit order and catalogue here. */
export const ${plan.packExport}: QuestionPack = {
  packId: "${plan.packId}",
  version: "${plan.version}",
  release: "draft",
  profile: "party",
  illustrative: false,
  order: ["hello"],
  catalogue: [hello],
};
`;
}

export function registerPack(registrySource: string, plan: NewPackPlan): string {
  const importLine = `import { ${plan.packExport} } from "./packs/${plan.packId}/manifest.ts";\n`;
  if (registrySource.includes(importLine) || registrySource.includes(plan.packExport)) {
    throw new Error(`Registry already mentions ${plan.packExport}.`);
  }
  if (
    !registrySource.includes(
      'import { examplePack } from "./packs/example/manifest.ts";',
    )
  ) {
    throw new Error("Could not find the examplePack import in registry.ts.");
  }
  let next = registrySource.replace(
    'import { examplePack } from "./packs/example/manifest.ts";\n',
    `import { examplePack } from "./packs/example/manifest.ts";\n${importLine}`,
  );
  const packs = "export const questionPacks = [demoPack, examplePack] as const;";
  if (!next.includes(packs)) {
    throw new Error("Could not find the questionPacks array in registry.ts.");
  }
  next = next.replace(
    packs,
    `export const questionPacks = [demoPack, examplePack, ${plan.packExport}] as const;`,
  );
  return next;
}

export function writeNewPack(root: string, rawName: string): NewPackPlan {
  const plan = planNewPack(root, rawName);
  const registryPath = path.join(root, "apps/api/src/questions/registry.ts");
  const registry = readFileSync(registryPath, "utf8");
  const updated = registerPack(registry, plan);
  mkdirSync(plan.packDir, { recursive: true });
  writeFileSync(plan.helloPath, helloSource(plan.packId));
  writeFileSync(plan.manifestPath, manifestSource(plan));
  writeFileSync(registryPath, updated);
  return plan;
}

function main(): void {
  const name = process.argv
    .slice(2)
    .filter((arg) => arg !== "--")
    .at(-1);
  if (!name) {
    console.error("Usage: npm run new-pack -- <name>");
    process.exit(1);
  }
  const plan = writeNewPack(projectRoot(), name);
  console.log(`Created pack ${plan.packId} (${plan.version}) in ${plan.packDir}`);
  console.log(
    "Register it on Start party pack by setting packId in party-config.ts if this is tonight's show.",
  );
  console.log("Then run: npm run content:check");
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main();
}
