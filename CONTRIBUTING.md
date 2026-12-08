# Contributing to BYOQ

BYOQ is a forkable party quiz engine. Pull requests that keep the engine generic and the packs data-driven are welcome.

## Setup

```bash
npm install
npm run setup
npm run dev
```

Do not commit `.dev.vars`, `.env`, private keys, or credential files. Example templates may be edited.

## Checks

Run these before you open a pull request:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test:unit
npm run test -w @byoq/api
npm run content:check
npm run build
```

Do not add Playwright or other end-to-end browser runners.

## Questions and packs

Scaffold a pack with `npm run new-pack -- your-night`, then:

1. Put questions in `apps/api/src/questions/packs/<pack>/`.
2. Use a helper from `apps/api/src/questions/authoring.ts`.
3. Register the export on `catalogue` in that pack's `manifest.ts`.
4. Add the id to `order` only when it is ready to play.
5. Set party identity in `apps/api/src/questions/party-config.ts`.
6. Run `npm run content:check` (and `npm run content:export` if you want the offline keys).

A coding agent can follow `.cursor/rules/byoq-packs.mdc` and `docs/question-authoring.md`.

## Style

- npm workspaces only (never pnpm or yarn).
- British English in guest and stage copy.
- Keep secrets, answer keys, and personal diagnostics off the projector.
- The server is authoritative. Do not add a second WebSocket, score engine, or question CMS.

## Agent rules

Edit files under `.agents`, then run `npm run agents:sync`. Do not hand-edit the generated copies.
