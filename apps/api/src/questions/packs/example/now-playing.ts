import { choiceQuestion } from "../../authoring.ts";

export const nowPlaying = choiceQuestion({
  id: "now-playing",
  title: "House anthem",
  status: "ready",
  presentation: "now-playing",
  prompt: "Which of these should be the house anthem?",
  instructions: "Pick a track, then send.",
  options: [
    { id: "overture", label: "Overture" },
    { id: "night-drive", label: "Night drive" },
    { id: "credits", label: "End credits" },
    { id: "encore", label: "Encore" },
  ],
  correctOption: { known: "night-drive" },
});
