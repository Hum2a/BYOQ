import { rankQuestion } from "../../authoring.ts";

export const rankPlanets = rankQuestion({
  id: "rank-planets",
  title: "Closest planets",
  status: "ready",
  prompt: "Order these planets from closest to the Sun to furthest.",
  instructions: "Drag into order, then send.",
  items: [
    { id: "venus", label: "Venus" },
    { id: "earth", label: "Earth" },
    { id: "mercury", label: "Mercury" },
    { id: "mars", label: "Mars" },
  ],
  tiers: [
    { id: "first", label: "1st" },
    { id: "second", label: "2nd" },
    { id: "third", label: "3rd" },
    { id: "fourth", label: "4th" },
  ],
  truth: {
    known: [
      { tierId: "first", itemIds: ["mercury"] },
      { tierId: "second", itemIds: ["venus"] },
      { tierId: "third", itemIds: ["earth"] },
      { tierId: "fourth", itemIds: ["mars"] },
    ],
  },
});
