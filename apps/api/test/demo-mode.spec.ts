import { describe, expect, it } from "vitest";
import { demoHostPathAllowed } from "../src/room/access.ts";
import {
  demoMaxPlayers,
  isLocalApp,
  isPublicLiveDemo,
  playerCapForApp,
} from "../src/room/limits.ts";

describe("public live demo", () => {
  it("is distinct from local development", () => {
    expect(isPublicLiveDemo("demo")).toBe(true);
    expect(isPublicLiveDemo("local")).toBe(false);
    expect(isLocalApp("demo")).toBe(false);
    expect(playerCapForApp("demo")).toBe(demoMaxPlayers);
    expect(playerCapForApp("production")).toBeGreaterThan(demoMaxPlayers);
  });

  it("lets a demo host open their room but not the catalogue", () => {
    expect(demoHostPathAllowed("/api/admin/rooms/ABCDEFGH")).toBe(true);
    expect(demoHostPathAllowed("/api/admin/rooms/ABCDEFGH/live")).toBe(true);
    expect(demoHostPathAllowed("/api/admin/rooms/current")).toBe(true);
    expect(demoHostPathAllowed("/api/admin/rooms")).toBe(false);
    expect(demoHostPathAllowed("/api/admin/rooms/ABCDEFGH/resume")).toBe(false);
    expect(demoHostPathAllowed("/api/admin/content")).toBe(false);
    expect(demoHostPathAllowed("/api/admin/kart-preview")).toBe(false);
    expect(demoHostPathAllowed("/api/rooms/sample")).toBe(false);
  });
});
