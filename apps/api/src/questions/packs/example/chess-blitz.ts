import { chessQuestion } from "../../authoring.ts";

export const chessBlitz = chessQuestion({
  id: "chess-blitz",
  title: "Chess blitz",
  status: "ready",
  prompt: "Play one-minute blitz against the house bot.",
  instructions:
    "You play White, 1+0. Score Black pieces you capture: Q10 R5 B3 N3 P1. Checkmate is at least 40. Win on time: captures + 15.",
  points: 40,
  collectMs: 120_000,
  initialTimeMs: 60_000,
  incrementMs: 0,
  attribution: "never",
});
