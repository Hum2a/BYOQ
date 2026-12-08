import { sliderQuestion } from "../../authoring.ts";

/** Highest guess that still sits under the truth wins. */
export const underbidPrice = sliderQuestion({
  id: "underbid-price",
  title: "Under the price",
  status: "ready",
  prompt: "The souvenir mug costs this much. Bid just under, without going over.",
  instructions: "Enter a price, then send. Going over scores nothing.",
  scoring: "under",
  input: "number",
  minimum: 0,
  maximum: 20,
  step: 0.01,
  unit: "pounds",
  initial: 5,
  truth: { known: 7.3 },
  points: 100,
});
