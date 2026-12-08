import { rankQuestion } from "../../authoring.ts";

export type QuoteSpeaker = "alex" | "sam" | "neither";
export type QuoteSortQuote = {
  id: string;
  quote: string;
  speaker: QuoteSpeaker | null;
};

/** Neutral stand-in quotes. Replace with your own; keep speaker ids matching `tiers`. */
export const exampleQuotes: readonly QuoteSortQuote[] = [
  { id: "quote-01", quote: "The snacks are part of the strategy.", speaker: "alex" },
  {
    id: "quote-02",
    quote: "If we start on time, we can finish on time.",
    speaker: "sam",
  },
  { id: "quote-03", quote: "I definitely read the instructions.", speaker: "neither" },
  { id: "quote-04", quote: "One more round, then we eat.", speaker: "alex" },
  { id: "quote-05", quote: "The projector is a personality now.", speaker: "sam" },
  { id: "quote-06", quote: "This is a professional operation.", speaker: "neither" },
];

/**
 * Bucket-sort "Who said it?". Speaker labels and portrait files come from the
 * pack, not the design. Add a `neither` tier if some lines belong to nobody.
 */
export function makeQuoteSort(quotes: readonly QuoteSortQuote[] = exampleQuotes) {
  const tiers = [
    {
      id: "alex",
      label: "Alex",
      image: "/assets/questions/quote-sort/alex.png",
    },
    {
      id: "sam",
      label: "Sam",
      image: "/assets/questions/quote-sort/sam.png",
    },
    { id: "neither", label: "Neither" },
  ];
  const unassigned = quotes.filter((entry) => entry.speaker === null);
  return rankQuestion({
    id: "quote-sort",
    title: "Who said it?",
    prompt: "Who said it? Sort every quote into Alex, Sam or Neither.",
    presentation: "quote-sort",
    instructions:
      "Assign every quote, then send the whole list. You can change picks until you send.",
    input: "buckets",
    scoring: "placement",
    mode: "complete",
    ties: "shared",
    collectMs: 120_000,
    items: quotes.map((entry) => ({ id: entry.id, label: entry.quote })),
    tiers,
    truth: unassigned.length
      ? {
          missing: {
            code: "truth",
            name: "quote-speakers",
            detail: `Confirm the speaker for ${unassigned.length} quotes.`,
          },
        }
      : {
          known: tiers
            .map((tier) => ({
              tierId: tier.id,
              itemIds: quotes
                .filter((entry) => entry.speaker === tier.id)
                .map((entry) => entry.id),
            }))
            .filter((group) => group.itemIds.length > 0),
        },
    notes: "Example quote-sort. Replace quotes and speaker names in this file.",
  });
}

export const quoteSort = makeQuoteSort();
