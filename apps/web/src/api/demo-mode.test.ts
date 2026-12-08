import { expect, it } from "vitest";
import { readDemoBuild, sourceRepoUrl } from "./demo-mode";

it("treats only APP_ENV demo as the public live demo build", () => {
  expect(readDemoBuild({ VITE_APP_ENV: "demo" })).toBe(true);
  expect(readDemoBuild({ VITE_APP_ENV: "local" })).toBe(false);
  expect(readDemoBuild({ VITE_APP_ENV: "production" })).toBe(false);
  expect(readDemoBuild({})).toBe(false);
  expect(sourceRepoUrl).toMatch(/^https:\/\/github\.com\//);
});
