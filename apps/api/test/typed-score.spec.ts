import { describe, expect, it } from "vitest";
import { toPlayable, typedQuestion } from "../src/questions/authoring.ts";
import { checkTypedAnswer, pointsForTyped } from "../src/questions/typed.ts";
import {
  editDistance,
  matchTyped,
  normaliseTyped,
} from "../src/questions/typed-match.ts";
function playable() {
  const question = toPlayable(
    typedQuestion({
      id: "real-name",
      title: "Real name",
      prompt: "What was their real name?",
      points: 100,
      maxLength: 30,
      accepted: { known: ["Pat Hale", "Patricia Hale"] },
    }),
  );
  if (!question || question.kind !== "typed") {
    throw new Error("The typed fixture is ready.");
  }
  return question;
}

describe("typed answer matching", () => {
  it("ignores case, accents, punctuation, hyphens and spacing", () => {
    expect(normaliseTyped("  Stephen  YAXLEY-Lennon! ")).toBe("stephen yaxley lennon");
    expect(normaliseTyped("Zoë O’Brien")).toBe("zoe obrien");
    expect(matchTyped("pat hale", ["Pat Hale"]).correct).toBe(true);
    expect(matchTyped("PATHALE", ["Pat Hale"]).correct).toBe(true);
    expect(matchTyped("stephen yaxley lennon", ["Stephen Yaxley-Lennon"]).correct).toBe(
      true,
    );
  });

  it("forgives a small typo and a swapped pair, but not a different name", () => {
    expect(editDistance("harvey", "havrey")).toBe(1);
    expect(matchTyped("Pat Hale", ["Pat Hale"]).correct).toBe(true);
    expect(matchTyped("Steven Yaxley-Lennon", ["Stephen Yaxley-Lennon"]).correct).toBe(
      true,
    );
    expect(matchTyped("David Paulsen", ["David Paulden"]).correct).toBe(true);
    expect(matchTyped("Pat Snow", ["Pat Hale"]).correct).toBe(false);
    expect(matchTyped("Hale", ["Pat Hale"]).correct).toBe(false);
    expect(matchTyped("Ann", ["Ian"]).correct).toBe(false);
    expect(matchTyped("", ["Pat Hale"]).correct).toBe(false);
  });

  it("reports which accepted spelling matched", () => {
    expect(matchTyped("patricia hale", ["Pat Hale", "Patricia Hale"])).toEqual({
      correct: true,
      matched: "Patricia Hale",
    });
  });
});

describe("typed answer scoring", () => {
  it("scores the question's points for a match and 0 otherwise", () => {
    const question = playable();
    expect(pointsForTyped(question, "pat hale")).toEqual({
      points: 100,
      detail: "correct",
    });
    expect(pointsForTyped(question, "Count Binface")).toEqual({
      points: 0,
      detail: "miss",
    });
    expect(pointsForTyped(question, undefined)).toEqual({
      points: 0,
      detail: "missing",
    });
  });

  it("trims answers and rejects empty, oversized, or control-character text", () => {
    const question = playable();
    expect(checkTypedAnswer(question, "  Pat Hale  ")).toEqual({
      ok: true,
      body: "Pat Hale",
    });
    for (const value of ["", "   ", 42, null, "x".repeat(31), "Pat\nHale"]) {
      expect(checkTypedAnswer(question, value).ok).toBe(false);
    }
  });
});
