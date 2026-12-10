# Build progress

BYOQ is a generic, open-source fork of a personal party-quiz snapshot. Personal question packs, names, and deployment ids were removed. The example pack in `apps/api/src/questions/packs/example/` is the default party script.

## Public live demo (`APP_ENV=demo`)

Wrangler `env.demo` deploys Worker `byoq-demo` on workers.dev. Anyone can host the example pack from the home page. Email, Better Auth / Postgres, catalogue editing, and persistent photo uploads are off. Caps: 32 rooms, 24 players. See `docs/deploy-demo.md`. This change does not deploy.

## Demo live-deploy follow-ups

- README Live demo URL is `https://byoq-demo.humzab.workers.dev`. Forks still get `byoq-demo.<subdomain>.workers.dev`.
- `npm run deploy:demo` attaches `CLIENT_API_KEY` from `apps/api/.dev.vars.demo` with `--secrets-file` so a first deploy works before the Worker exists. Documented in `docs/deploy-demo.md` with `CLOUDFLARE_ACCOUNT_ID` and Windows notes. This change does not deploy.
- Wrangler `preview_urls` is `false` at the top level and on staging, production, and demo.
- Client API key header is `x-byoq-client-key`. Clients send that name. The Worker still accepts `x-26-client-key`.

## Current

- Packages: `@byoq/api`, `@byoq/web`, `@byoq/shared`, `@byoq/emails`, `@byoq/kart-solo`
- Workers: `byoq-local`, `byoq-staging`, `byoq`, `byoq-demo`
- Public hosts: placeholders `byoq-staging.example.com` / `byoq.example.com`; live demo `https://byoq-demo.humzab.workers.dev` (forks: `byoq-demo.<your-subdomain>.workers.dev`)
- Packs: illustrative `demo-2026-09-22` and draft `example-draft`

## Checks (this demo-env pass)

- `npm run typecheck` — pass
- `npm run lint` — pass (existing react-refresh warnings only)
- `npm run format:check` — pass
- `npm run test:unit` — 1028 passed
- `npm run test -w @byoq/api` — 806 passed
- `npm run test:release` — 91 passed
- `npm run content:check` — demo and example packs pass
- `npm run build` — pass, web gzip budgets hold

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
