import { sliderQuestion } from "../../authoring.ts";

export const sliderOceans = sliderQuestion({
  id: "slider-oceans",
  title: "How many oceans?",
  status: "ready",
  prompt: "How many oceans are usually named on a school globe?",
  instructions: "Slide to your estimate, then send.",
  minimum: 0,
  maximum: 10,
  step: 1,
  unit: "oceans",
  initial: 4,
  truth: { known: 5 },
  bands: [
    { within: 0, points: 100 },
    { within: 1, points: 40 },
  ],
});
