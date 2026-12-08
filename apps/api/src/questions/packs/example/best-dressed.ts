import { guessQuestion } from "../../authoring.ts";

export const bestDressed = guessQuestion({
  id: "best-dressed",
  title: "Best dressed",
  status: "ready",
  prompt: "Who is best dressed tonight?",
  instructions: "Vote for a guest. Self-votes are allowed. Most votes wins.",
  points: 100,
  collectMs: 30_000,
  roster: "room",
  scoring: "majority",
  award: "nominees",
  selfVote: "allowed",
  explanation: "The guest with the most votes takes the points. Ties share the award.",
});
