import { duelQuestion } from "../../authoring.ts";

export const clash = duelQuestion({
  id: "clash",
  title: "Closer to ten",
  status: "ready",
  prompt: "Illustrative demo: get closer to 10 than your opponent.",
  points: 50,
  collectMs: 20_000,
  attribution: "after",
  minimum: 0,
  maximum: 50,
  step: 1,
  target: 10,
  within: 2,
  tieBreak: "off",
});
