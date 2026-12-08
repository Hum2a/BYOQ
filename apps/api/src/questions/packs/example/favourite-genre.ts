import { choiceQuestion } from "../../authoring.ts";

/**
 * One-at-a-time option reveal. The host taps Advance once per option, then
 * Open answering. Swap labels for your night; keep four options for the demo.
 */
export const favouriteGenre = choiceQuestion({
  id: "favourite-genre",
  title: "Favourite genre",
  status: "ready",
  prompt: "What is the room's favourite kind of noise?",
  instructions: "Wait until every option is on screen, then pick one and send.",
  optionReveal: "one-at-a-time",
  outcome: { kind: "poll" },
  options: [
    { id: "jazz", label: "Late-night jazz" },
    { id: "goat", label: "Screaming goat sounds" },
    { id: "choir", label: "A village choir" },
    { id: "rain", label: "Rain on a tin roof" },
  ],
});
