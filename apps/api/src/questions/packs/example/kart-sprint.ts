import { kartQuestion } from "../../authoring.ts";

export const kartSprint = kartQuestion({
  id: "kart-sprint",
  trackId: "mario-circuit-v1",
  title: "Kart sprint",
  status: "ready",
  prompt: "One lap. Three minutes. Fastest finish wins.",
  instructions:
    "Race on your phone held sideways. Slide the pad to steer, push up to accelerate, pull down to brake and hold R to drift. The big screen shows the live map and race order.",
  explanation:
    "Fastest completed lap wins. Finishers share place on equal times; DNF scores zero.",
});
