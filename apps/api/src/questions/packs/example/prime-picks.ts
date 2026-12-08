import { choiceQuestion } from "../../authoring.ts";

/** Partial-credit multi-select. Extra decoys cancel hits. */
export const primePicks = choiceQuestion({
  id: "prime-picks",
  title: "Which numbers are prime?",
  status: "ready",
  prompt: "Tick every prime. A wrong tick costs a right one.",
  instructions: "Select the primes, then send.",
  points: 100,
  speedBonus: null,
  outcome: {
    kind: "multiple",
    optionIds: ["two", "three"],
    scoring: "partial",
  },
  options: [
    { id: "two", label: "2" },
    { id: "three", label: "3" },
    { id: "four", label: "4" },
    { id: "nine", label: "9" },
  ],
});
