import { sliderQuestion } from "../../authoring.ts";

/** Ordinary slider with partial-credit bands. Truth is invented for the example. */
export const inflationEstimate = sliderQuestion({
  id: "inflation-estimate",
  title: "How many?",
  status: "ready",
  prompt: "How many seconds in a TV advert break, give or take?",
  instructions: "Slide to your estimate, then send.",
  minimum: 5,
  maximum: 100,
  step: 1,
  unit: "seconds",
  initial: 30,
  truth: { known: 30 },
  bands: [
    { within: 0, points: 100 },
    { within: 2, points: 75 },
    { within: 10, points: 40 },
  ],
});
