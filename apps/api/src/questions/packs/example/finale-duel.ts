import { finaleQuestion } from "../../authoring.ts";

/** Alex and Sam are fixture names so the finale can score. They are not guests. */
export const finaleDuel = finaleQuestion({
  id: "finale-duel",
  title: "Final duel",
  status: "ready",
  prompt: "The final duel.",
  minimum: 0,
  maximum: 20,
  step: 1,
  target: 10,
  within: 2,
  tieBreak: "tied",
  contestants: { known: ["Alex", "Sam"] },
  predictionPoints: 30,
});
