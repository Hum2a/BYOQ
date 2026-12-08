import { choiceQuestion } from "../../authoring.ts";

export const cursedSearch = choiceQuestion({
  id: "cursed-search",
  title: "Push your luck",
  status: "ready",
  prompt: "Stay in as the stakes rise, or bank what you have.",
  instructions:
    "Watch the lines. Bail to bank. Wait too long and you may score nothing.",
  collectMs: 30_000,
  speedBonus: null,
  options: [
    { id: "stay", label: "Stay in" },
    { id: "bail", label: "Bank it" },
  ],
  outcome: {
    kind: "push",
    lines: [
      "The first line is safe.",
      "The second line is still fine.",
      "The third line is getting spicy.",
      "The fourth line is a gamble.",
    ],
    lineMs: 6_000,
    banks: [100, 250, 450, 700],
    raidAfter: [2, 3, 4, null],
  },
});
