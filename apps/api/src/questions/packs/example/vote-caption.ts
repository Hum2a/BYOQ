import { voteQuestion } from "../../authoring.ts";

export const voteCaption = voteQuestion({
  id: "vote-caption",
  title: "Caption this",
  status: "ready",
  prompt: "Write a one-line caption for tonight.",
  instructions: "Write a line, then vote for a favourite.",
  candidateMode: "all",
});
