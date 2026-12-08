import { choiceQuestion } from "../../authoring.ts";

/** Ordinary scored multiple-choice. Swap the prompt and options for your night. */
export const triviaCapital = choiceQuestion({
  id: "trivia-capital",
  title: "Capital city",
  status: "ready",
  prompt: "What is the capital of France?",
  instructions: "Pick one, then send.",
  options: [
    { id: "a", label: "Berlin" },
    { id: "b", label: "Madrid" },
    { id: "c", label: "Paris" },
    { id: "d", label: "Rome" },
  ],
  correctOption: { known: "c" },
  explanation: "Paris.",
  notes:
    "Example scored choice. Points trolls apply unless you set modifiers yourself.",
});
