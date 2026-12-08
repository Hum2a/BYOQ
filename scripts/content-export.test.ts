import assert from "node:assert/strict";
import { test } from "node:test";
import { examplePack } from "../apps/api/src/questions/packs/example/manifest.ts";
import { playableQuestions } from "../apps/api/src/questions/registry.ts";
import { answerBlock, orderBlock } from "./content-export.ts";

const questions = playableQuestions(examplePack);

test("every example question has a reveal in both exports", () => {
  assert.equal(questions.length, examplePack.order.length);
  for (const [index, question] of questions.entries()) {
    for (const block of [answerBlock(question, index), orderBlock(question, index)]) {
      assert.doesNotMatch(block, /\b(?:undefined|null)\b/, question.id);
      assert.match(block, /^(?:Reveal|Say at the reveal): \S.*$/m, question.id);
    }
  }
});

test("example reveals cover quote-sort, kart and chess scoring", () => {
  const blocks = new Map(
    questions.map((question, index) => [question.id, orderBlock(question, index)]),
  );
  assert.match(blocks.get("quote-sort") ?? "", /Alex|Sam|Neither/);
  const runningOrder = [...blocks.values()].join("\n");
  assert.match(
    runningOrder,
    /Checkmating the bot earns at least 40 points\. Winning on time adds 15 points/,
  );
  assert.match(runningOrder, /Fastest completed lap wins/);
});
