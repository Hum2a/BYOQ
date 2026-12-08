import { choiceQuestion } from "../../authoring.ts";

/** A poll has no right answer and scores nothing. */
export const icebreakerPoll = choiceQuestion({
  id: "icebreaker-poll",
  title: "Weekend plans",
  status: "ready",
  prompt: "What would you rather do this weekend?",
  instructions: "There is no right answer. Pick one, then send.",
  outcome: { kind: "poll" },
  options: [
    { id: "walk", label: "A long walk" },
    { id: "film", label: "A film night" },
    { id: "cook", label: "Cooking for friends" },
    { id: "sleep", label: "An early night" },
  ],
});
