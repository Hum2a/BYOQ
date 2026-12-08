import type { QuestionPack } from "../../definition.ts";
import { triviaCapital } from "./trivia-capital.ts";
import { icebreakerPoll } from "./icebreaker-poll.ts";
import { trolleyPoll } from "./trolley-poll.ts";
import { redOrBlue } from "./red-or-blue.ts";
import { cursedSearch } from "./cursed-search.ts";
import { sliderOceans } from "./slider-oceans.ts";
import { typedElement } from "./typed-element.ts";
import { commonPassword } from "./common-password.ts";
import { rankPlanets } from "./rank-planets.ts";
import { quoteSort } from "./quote-sort.ts";
import { whoSaidIt } from "./who-said-it.ts";
import { voteCaption } from "./vote-caption.ts";
import { knockoutCaption } from "./knockout-caption.ts";
import { guessPlaylist } from "./guess-playlist.ts";
import { bestDressed } from "./best-dressed.ts";
import { duelNumber } from "./duel-number.ts";
import { finaleDuel } from "./finale-duel.ts";
import { wordleParty } from "./wordle-party.ts";
import { mapClue } from "./map-clue.ts";
import { kartSprint } from "./kart-sprint.ts";
import { chessBlitz } from "./chess-blitz.ts";
import { nowPlaying } from "./now-playing.ts";
import { trueFruits } from "./true-fruits.ts";
import { primePicks } from "./prime-picks.ts";
import { favouriteGenre } from "./favourite-genre.ts";
import { inflationEstimate } from "./inflation-estimate.ts";
import { underbidPrice } from "./underbid-price.ts";
import { roomMedian } from "./room-median.ts";

/**
 * Shipped example pack. Fake trivia plus one of each round type.
 * Duplicate this folder, change `packId`, and register it in `registry.ts`.
 * `example-draft` is playable via Start party pack after the host saves an order
 * (the default order below is used when nothing is saved).
 */
export const examplePack: QuestionPack = {
  packId: "example",
  version: "example-draft",
  release: "draft",
  profile: "party",
  illustrative: false,
  order: [
    "trivia-capital",
    "icebreaker-poll",
    "favourite-genre",
    "true-fruits",
    "prime-picks",
    "now-playing",
    "who-said-it",
    "slider-oceans",
    "inflation-estimate",
    "underbid-price",
    "room-median",
    "typed-element",
    "common-password",
    "rank-planets",
    "quote-sort",
    "trolley-poll",
    "red-or-blue",
    "cursed-search",
    "vote-caption",
    "knockout-caption",
    "guess-playlist",
    "map-clue",
    "wordle-party",
    "chess-blitz",
    "duel-number",
    "finale-duel",
    "kart-sprint",
    "best-dressed",
  ],
  catalogue: withPointsTrolls([
    triviaCapital,
    icebreakerPoll,
    favouriteGenre,
    trueFruits,
    primePicks,
    nowPlaying,
    whoSaidIt,
    sliderOceans,
    inflationEstimate,
    underbidPrice,
    roomMedian,
    typedElement,
    commonPassword,
    rankPlanets,
    quoteSort,
    trolleyPoll,
    redOrBlue,
    cursedSearch,
    voteCaption,
    knockoutCaption,
    guessPlaylist,
    mapClue,
    wordleParty,
    chessBlitz,
    kartSprint,
    duelNumber,
    finaleDuel,
    bestDressed,
  ]),
};

function withPointsTrolls(
  catalogue: QuestionPack["catalogue"],
): QuestionPack["catalogue"] {
  return catalogue.map((question) =>
    question.kind === "choice" &&
    question.outcome.kind === "correct" &&
    question.modifiers === undefined
      ? { ...question, modifiers: ["steal", "robin-hood", "share"] as const }
      : question,
  );
}
