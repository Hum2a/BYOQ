import { choiceQuestion } from "../../authoring.ts";

export const redOrBlue = choiceQuestion({
  id: "red-or-blue",
  title: "Red or blue",
  status: "ready",
  presentation: "red-blue-pill",
  prompt:
    "Everyone picks red or blue. If more than half pick blue, everyone who answered scores. Otherwise only red scores.",
  options: [
    { id: "red", label: "Red" },
    { id: "blue", label: "Blue" },
  ],
  outcome: {
    kind: "threshold",
    optionId: "blue",
    above: 0.5,
    met: "everyone",
    otherwise: ["red"],
  },
});
