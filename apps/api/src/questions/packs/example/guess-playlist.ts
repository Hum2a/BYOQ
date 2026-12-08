import { guessQuestion } from "../../authoring.ts";

/** Named-guess fixture. "Alex" is a stand-in, not a real guest. */
export const guessPlaylist = guessQuestion({
  id: "guess-playlist",
  title: "Who brought the playlist?",
  status: "ready",
  prompt: "Who brought the playlist?",
  roster: "room",
  scoring: "named",
  truth: { known: "Alex" },
});
