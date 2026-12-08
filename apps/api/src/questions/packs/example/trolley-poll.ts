import { choiceQuestion } from "../../authoring.ts";

export const trolleyPoll = choiceQuestion({
  id: "trolley-poll",
  title: "The lever",
  status: "ready",
  presentation: "trolley-lever",
  prompt: "A runaway trolley. Do you pull the lever?",
  instructions: "There is no score. Pick one, then send.",
  outcome: { kind: "poll" },
  options: [
    { id: "pull", label: "Pull the lever" },
    { id: "leave", label: "Leave it" },
  ],
});
