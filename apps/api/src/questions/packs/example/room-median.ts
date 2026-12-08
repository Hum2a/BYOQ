import { sliderQuestion } from "../../authoring.ts";

/** Closest to the room's median scores most. */
export const roomMedian = sliderQuestion({
  id: "room-median",
  title: "Guess the room",
  status: "ready",
  prompt: "What percentage of this room brought a jumper?",
  instructions: "Slide to your guess. Closest to the median scores most.",
  scoring: "consensus",
  minimum: 0,
  maximum: 100,
  step: 1,
  unit: "%",
  initial: 50,
  truth: { known: null },
  points: 100,
});
