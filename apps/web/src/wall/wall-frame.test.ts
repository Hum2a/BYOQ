import { describe, expect, it } from "vitest";
import { canonicalWallFrame, wallFrameSchema, wallFrames } from "@byoq/shared";

describe("wall frames", () => {
  it("lists party instead of birthday", () => {
    expect(wallFrames).toContain("party");
    expect(wallFrames).not.toContain("birthday");
  });

  it("accepts the stored birthday id as party", () => {
    expect(canonicalWallFrame("birthday")).toBe("party");
    expect(wallFrameSchema.parse("birthday")).toBe("party");
    expect(wallFrameSchema.parse("party")).toBe("party");
  });
});
