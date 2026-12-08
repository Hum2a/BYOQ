/**
 * Event identity for this checkout. Change these values for your night.
 * Running order still lives in `packs/example/manifest.ts` (`order`).
 * Theme palettes live in `apps/web/src/theme/themes.ts`.
 */
export const partyConfig = {
  /** Guest-facing name on the home page and projector. */
  name: "Example night",
  tagline: "Bring your own questions.",
  /** Host / operator (admin phone). */
  hostName: "Alex",
  /** Presenter with the talking-points phone. */
  presenterName: "Sam",
  /** Default pack started by "Start party pack". */
  packId: "example" as const,
  /** Must match a theme id in `apps/web/src/theme/themes.ts`. */
  defaultThemeId: "byoq-basic",
} as const;

export type PartyConfig = typeof partyConfig;
