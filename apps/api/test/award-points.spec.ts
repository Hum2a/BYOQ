import { describe, expect, it } from "vitest";
import { awardsPoints } from "../src/questions/multiple-choice";
import { icebreakerPoll } from "../src/questions/packs/example/icebreaker-poll";
import { trolleyPoll } from "../src/questions/packs/example/trolley-poll";
import { examplePack } from "../src/questions/packs/example/manifest";

describe("awardsPoints", () => {
  it("is false for polls and for rounds worth nothing, true otherwise", () => {
    expect(
      awardsPoints({ points: 100, kind: "choice", outcome: { kind: "poll" } }),
    ).toBe(false);
    expect(awardsPoints({ points: 0, kind: "slider" })).toBe(false);
    expect(
      awardsPoints({ points: 100, kind: "choice", outcome: { kind: "correct" } }),
    ).toBe(true);
    expect(awardsPoints({ points: 50, kind: "vote" })).toBe(true);
  });

  it("marks example polls as unscoring and keeps scored rounds scoring", () => {
    expect(awardsPoints(icebreakerPoll)).toBe(false);
    expect(awardsPoints(trolleyPoll)).toBe(false);
    const polls = examplePack.catalogue.filter(
      (q) => q.kind === "choice" && q.outcome.kind === "poll",
    );
    expect(polls.map(({ id }) => id)).toEqual(
      expect.arrayContaining(["icebreaker-poll", "trolley-poll"]),
    );
    for (const poll of polls) expect(awardsPoints(poll)).toBe(false);
    const scored = examplePack.catalogue.filter(
      (q) => q.kind === "choice" && q.outcome.kind === "correct" && q.points > 0,
    );
    expect(scored.length).toBeGreaterThan(0);
    for (const question of scored) expect(awardsPoints(question)).toBe(true);
  });
});
