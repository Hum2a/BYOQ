import { typedQuestion } from "../../authoring.ts";

export const commonPassword = typedQuestion({
  id: "common-password",
  title: "Most common password",
  status: "ready",
  prompt: "Invent the password you think this room will type most often.",
  instructions: "Do not use a real password. Match the room to score.",
  scoring: "commonness",
  accepted: { known: [] },
  explanation:
    "Matching groups score; unique answers score zero. Never type a real password.",
});
