import { choiceQuestion } from "../../authoring.ts";

/** Exact-set multi-select. Guests must pick every true option and no decoys. */
export const trueFruits = choiceQuestion({
  id: "true-fruits",
  title: "Which of these are fruits?",
  status: "ready",
  prompt: "Tick every fruit. Leave the vegetables.",
  instructions: "Select every fruit, then send.",
  points: 100,
  speedBonus: null,
  outcome: {
    kind: "multiple",
    optionIds: ["apple", "banana", "cherry"],
    scoring: "exact",
  },
  options: [
    { id: "apple", label: "Apple" },
    { id: "banana", label: "Banana" },
    { id: "cherry", label: "Cherry" },
    { id: "carrot", label: "Carrot" },
  ],
});
