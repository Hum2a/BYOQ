import { voteQuestion } from "../../authoring.ts";

export const knockoutCaption = voteQuestion({
  id: "knockout-caption",
  title: "Worst excuse",
  status: "ready",
  prompt: "Write the worst excuse for being late to a party.",
  instructions: "Write a fictional excuse. The room compares them head-to-head.",
  collectMs: 30_000,
  voteMs: 15_000,
  flow: {
    kind: "tournament",
    pick: "Pick the worse excuse.",
    heat: { finalists: 8, pairs: 5, ms: 45_000 },
  },
  explanation: "The winning author takes the points. No self-votes.",
});
