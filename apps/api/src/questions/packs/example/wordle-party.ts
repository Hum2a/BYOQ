import { wordleQuestion } from "../../authoring.ts";

export const wordleParty = wordleQuestion({
  id: "wordle-party",
  title: "Five letters",
  status: "ready",
  presentation: "glyph",
  prompt: "Find the five-letter word.",
  instructions: "Six guesses, two minutes.",
  answer: { known: "VULGY" },
});
