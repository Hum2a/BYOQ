import { mapGuessQuestion } from "../../authoring.ts";

export const mapClue = mapGuessQuestion({
  id: "map-clue",
  title: "Where are we?",
  status: "ready",
  prompt: "Where was this photo taken?",
  instructions: "Look for clues, then drop a pin and send it.",
  presentation: "where-are-we",
  target: {
    known: {
      lat: 30.4083,
      lng: -9.60199,
      label: "Agadir seafront, Morocco",
    },
  },
  media: [
    {
      name: "question",
      kind: "image",
      required: true,
      asset: "/assets/questions/where-are-we/photo.webp",
      creditUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      credit: "Elmschrat · CC BY-SA 3.0 · via Wikimedia Commons",
      alt: "A brick seafront promenade beside a sandy beach, palms and people in the sun",
    },
  ],
  explanation: "Agadir’s Atlantic promenade. The photo is a CC-licensed example clue.",
});
