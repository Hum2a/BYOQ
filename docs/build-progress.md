# Build progress

BYOQ is a generic, open-source fork of a personal party-quiz snapshot. Personal question packs, names, and deployment ids were removed. The example pack in `apps/api/src/questions/packs/example/` is the default party script.

## Public-ready follow-up

Photo-wall frame id is `party` (`birthday` still accepted). Unused personal/pack images were deleted. `npm run new-pack -- <slug>` scaffolds a pack. GitHub Check runs on `main` and PRs; e2e stays manual.

## Current

- Packages: `@byoq/api`, `@byoq/web`, `@byoq/shared`, `@byoq/emails`, `@byoq/kart-solo`
- Workers: `byoq-local`, `byoq-staging`, `byoq`
- Public hosts: placeholders `byoq-staging.example.com` / `byoq.example.com`
- Packs: illustrative `demo-2026-09-22` and draft `example-draft`

## Checks (this public-ready pass)

- `npm run typecheck` — pass
- `npm run lint` — pass (existing react-refresh warnings only)
- `npm run format:check` — pass
- `npm run test:unit` — 1027 passed
- `npm run test -w @byoq/api` — 802 passed
- `npm run test:release` — 88 passed
- `npm run content:check` — demo and example packs pass
- `npm run build` — pass, web gzip budgets hold; dist folder is `byoq_local`

## How to verify

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test:unit
npm run test -w @byoq/api
npm run content:check
npm run build
```

Do not treat this file as a historical diary of the original party.
