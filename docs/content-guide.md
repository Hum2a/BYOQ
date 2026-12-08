# Content guide

[Home](../README.md) · [Documentation](README.md) · [Question authoring](question-authoring.md)

Questions stay in versioned TypeScript. There is no CMS. How to add one is in [question-authoring.md](question-authoring.md).

- Illustrative smoke pack: `apps/api/src/questions/packs/demo/` (version `demo-2026-09-22`). Prompts keep the "Illustrative demo:" prefix.
- Party / example pack: `apps/api/src/questions/packs/example/` (version `example-draft`). Duplicate this folder for your night.
- Event identity: `apps/api/src/questions/party-config.ts`.

## Add a question

1. Create `apps/api/src/questions/packs/example/<id>.ts` with a helper from `authoring.ts`.
2. List it on `catalogue` in `manifest.ts`. Leave drafts out of `order`.
3. Guest JavaScript must not import the question file. Correct answers stay on the server.
4. Run `npm run content:check`.
5. Run `npm run content:export` to rewrite offline keys in `docs/content/`.

## Selected trolls in this build

Screen invasion, call from Mum, cracked screen, dodging button, nickname swap, hidden score, double or nothing, live typing, voice clip, theme song, and sponsor break. Replace assets under `apps/web/public/assets/` as you like.
