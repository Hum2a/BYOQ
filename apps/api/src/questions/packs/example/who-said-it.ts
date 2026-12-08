import { choiceQuestion } from "../../authoring.ts";

export const whoSaidIt = choiceQuestion({
  id: "who-said-it",
  title: "Who said it?",
  status: "ready",
  presentation: "who-said-it",
  prompt: "A meeting without a list is just a chat with extra chairs.",
  instructions: "Who said it? Pick one, then send.",
  options: [
    { id: "a", label: "Alex, allegedly in a group chat" },
    { id: "b", label: "Sam, presenting with a straight face" },
  ],
  correctOption: { known: "b" },
  explanation: "Sam. (This line is invented for the example pack.)",
});
