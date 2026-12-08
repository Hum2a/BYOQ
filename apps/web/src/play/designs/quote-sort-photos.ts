import type { PlaySnapshot } from "@byoq/shared";

type RankQuestion = Extract<PlaySnapshot["question"], { kind: "rank" }>;
type RankTier = RankQuestion["tiers"][number];

export function quoteSortTiers(question: RankQuestion): RankTier[] {
  return question.tiers;
}

export function quoteSortPeople(question: RankQuestion): RankTier[] {
  return question.tiers.filter((tier) => tier.id !== "neither");
}

export function quoteSortPreloadPaths(
  question: RankQuestion,
  surface: "phone" | "stage" = "phone",
): string[] {
  void surface;
  return quoteSortPeople(question)
    .map((tier) => tier.image)
    .filter((src): src is string => Boolean(src));
}
