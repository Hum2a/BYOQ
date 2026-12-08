import { duelQuestion } from "../../authoring.ts";

export const duelNumber = duelQuestion({
  id: "duel-number",
  title: "Closer to ten",
  status: "ready",
  prompt: "Get closer to 10 than your opponent.",
  minimum: 0,
  maximum: 20,
  step: 1,
  target: 10,
  within: 2,
  tieBreak: "off",
});
