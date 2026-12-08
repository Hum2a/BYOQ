/** Baked at build time from CLOUDFLARE_ENV. Local and tests stay off. */
export function readDemoBuild(
  env: { readonly VITE_APP_ENV?: string } = import.meta.env,
): boolean {
  return env.VITE_APP_ENV === "demo";
}

export const isDemoBuild = readDemoBuild();

export const sourceRepoUrl = "https://github.com/Hum2a/BYOQ";
