import { typedQuestion } from "../../authoring.ts";

export const typedElement = typedQuestion({
  id: "typed-element",
  title: "Chemical symbol",
  status: "ready",
  prompt: "What is the chemical symbol for gold?",
  instructions: "Type your answer, then send.",
  accepted: { known: ["Au"] },
  explanation: "Au, from Latin aurum.",
});
