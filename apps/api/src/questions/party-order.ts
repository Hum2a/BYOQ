import { partyOrderSchema, savePartyOrderSchema, type PartyOrder } from "@byoq/shared";
import { examplePack } from "./packs/example/manifest.ts";
import { toPlayable } from "./authoring.ts";
import { validatePack } from "./validate.ts";
import type { Question } from "./definition.ts";

export function validatePartyOrder(ids: readonly string[]): Question[] {
  const parsed = partyOrderSchema.shape.ids.safeParse(ids);
  if (!parsed.success || new Set(ids).size !== ids.length)
    throw new Error("Choose 1–80 different rounds.");
  const byId = new Map(examplePack.catalogue.map((q) => [q.id, q]));
  const problems = validatePack({ ...examplePack, order: [...ids] }).filter(
    (issue) => issue.level === "error",
  );
  if (problems.length) throw new Error(problems[0]!.message);
  return ids.map((id) => {
    const question = toPlayable(byId.get(id), false);
    if (!question) throw new Error(`Round ${id} is not ready.`);
    return question;
  });
}

export function readPartyOrder(sql: SqlStorage): PartyOrder {
  const row = sql
    .exec<{ payload: string }>("SELECT payload FROM pack_order WHERE id = 'example'")
    .toArray()[0];
  if (!row)
    return { revision: 0, ids: [...examplePack.order], updatedAt: null, history: [] };
  const saved = partyOrderSchema.parse(JSON.parse(row.payload));
  const known = new Set(examplePack.catalogue.map((question) => question.id));
  const ids = saved.ids.filter((id) => known.has(id));
  return {
    ...saved,
    ids: ids.length ? ids : [...examplePack.order],
  };
}

/** Called within the registry's synchronous transaction, including the receipt. */
export function savePartyOrder(sql: SqlStorage, raw: unknown, now: number): PartyOrder {
  const input = savePartyOrderSchema.parse(raw);
  if (!Number.isSafeInteger(now) || now < 0) throw new Error("Invalid save time.");
  validatePartyOrder(input.ids);
  const current = readPartyOrder(sql);
  if (current.revision !== input.expectedRevision)
    throw new Error("The running order changed in another tab. Refresh before saving.");
  const revision = current.revision + 1;
  const result: PartyOrder = {
    revision,
    ids: input.ids,
    updatedAt: now,
    history: [...current.history, { revision, at: now, count: input.ids.length }].slice(
      -20,
    ),
  };
  sql.exec(
    "INSERT INTO pack_order (id, payload) VALUES ('example', ?) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload",
    JSON.stringify(result),
  );
  return result;
}

export type PartyScript = {
  version: string;
  revision: number;
  questions: Question[];
};

export async function freezePartyOrder(order: PartyOrder): Promise<PartyScript> {
  const questions = validatePartyOrder(order.ids);
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(questions)),
  );
  const hash = [...new Uint8Array(digest)]
    .slice(0, 10)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return {
    version: `party-r${order.revision}-${hash}`,
    revision: order.revision,
    questions,
  };
}
