# Live demo deployment

[Home](../README.md) · [Deployment](deployment.md)

This is the public **workers.dev** demo: anyone can host and join a room that runs the example pack. It is not a private party environment. Do not attach a custom domain. Do not point it at Neon, Resend, or Better Auth.

The Worker name is `byoq-demo`. This repository's live demo is:

`https://byoq-demo.humzab.workers.dev`

A fork on another Cloudflare account gets its own `https://byoq-demo.<your-subdomain>.workers.dev` URL. Cloudflare prints that hostname after the first deploy.

## What this environment is

|                         | Demo                       | Staging / production     |
| ----------------------- | -------------------------- | ------------------------ |
| Public URL              | `*.workers.dev`            | Custom domain            |
| `APP_ENV`               | `demo`                     | `staging` / `production` |
| Create a room           | Anyone, from the home page | Signed-in administrator  |
| Question pack           | Example pack only          | Host-managed pack        |
| Email / magic link      | Off                        | Resend + Better Auth     |
| Postgres                | Not used                   | Neon (`DATABASE_URL`)    |
| Photo and voice uploads | Refused                    | R2 + Images              |
| Concurrent rooms        | 32                         | Uncapped by this policy  |
| Players per room        | 24                         | 100                      |

Kart solo and chess solo pages stay available as static practice. Live kart lobbies, rehearsals, sample rooms, catalogue editing, developer tools, and the all-rooms list are refused.

Photo uploads are refused in this environment. The R2 bucket `byoq-media-demo` still has to exist because Wrangler binds it; set a one-day object lifecycle on that bucket so a future change cannot keep guest media.

## Cloudflare resources to create

On the account that will serve the demo:

1. **Worker** `byoq-demo` — created by `npm run deploy:demo`.
2. **Durable Object classes** `PartyRoom` and `RoomCodeRegistry` — created by the inherited `v1` migration on first deploy. Do not delete them.
3. **R2 bucket** `byoq-media-demo` — create it before deploy (`npx wrangler r2 bucket create byoq-media-demo`). Uploads are disabled in code; add a lifecycle rule that expires objects after one day.

No custom domain, no Images binding, no Neon project, no Resend domain.

## Secrets

`env.demo.secrets.required` is only:

| Secret           | Purpose                                                                               |
| ---------------- | ------------------------------------------------------------------------------------- |
| `CLIENT_API_KEY` | Same value as `VITE_CLIENT_API_KEY` in `.env.demo`. Sent by the browser on API calls. |

Postgres (`DATABASE_URL`, `BETTER_AUTH_*`, `ADMIN_EMAIL`) and email (`RESEND_*`) are **not** required and must stay unset. If they are present they are still unused: demo mode never opens Better Auth or Resend.

## Forker steps

From a checkout of this repository, on an account you control. Commands are Node scripts and work on Windows (PowerShell or cmd) as well as macOS and Linux.

If `wrangler login` can see more than one Cloudflare account, set `CLOUDFLARE_ACCOUNT_ID` first so every Wrangler command targets the right one:

```powershell
$env:CLOUDFLARE_ACCOUNT_ID = "<account id>"
```

```bash
export CLOUDFLARE_ACCOUNT_ID=<account id>
```

```bash
npm install
npx wrangler login
npm run env:sync -- --env demo
npm run client-api-key:rotate -- --env demo
npx wrangler r2 bucket create byoq-media-demo
npm run deploy:demo
```

`npm run deploy:demo` builds with `CLOUDFLARE_ENV=demo` and deploys Worker `byoq-demo` with `workers_dev` enabled. It attaches `CLIENT_API_KEY` from `apps/api/.dev.vars.demo` using Wrangler `--secrets-file` (a temporary file that contains only that name). It does not migrate Postgres. It does not require a clean `master` branch. It does not attach a custom domain.

### First deploy and required secrets

`env.demo.secrets.required` is `CLIENT_API_KEY`. Wrangler refuses a deploy while that secret is unset. On a brand-new account the Worker does not exist yet, so this also fails:

```bash
npx wrangler secret put CLIENT_API_KEY --config apps/api/wrangler.jsonc --env demo
```

The error looks like `required secrets have not been set: CLIENT_API_KEY`. `npm run secrets-sync:demo` (`wrangler secret bulk`) has the same problem until the Worker exists.

`npm run deploy:demo` is the supported first-deploy path. It builds with `CLOUDFLARE_ENV=demo`, checks the generated Worker config, and attaches `CLIENT_API_KEY` from `apps/api/.dev.vars.demo` with `--secrets-file`. It fails locally if that file is missing or the key is blank. Generate the key with `npm run env:sync -- --env demo` and then `npm run client-api-key:rotate -- --env demo` before the first deploy. Do not commit `.dev.vars.demo` or `.env.demo`.

If you must call Wrangler by hand after that build, a fallback is:

```bash
npx wrangler deploy --config apps/web/dist/byoq_local/wrangler.json --secrets-file <file containing only CLIENT_API_KEY=...>
```

Confirm:

```bash
curl -sS https://byoq-demo.<your-subdomain>.workers.dev/api/health
```

You should see `"environment":"demo"`. Open the origin on a phone, tap **Host a demo room**, then **Join the party** with the join code on a second phone.

## After deploy

- Optional: set an R2 lifecycle on `byoq-media-demo` (expire after 1 day).
- Do not run `npm run db:migrate:*` against demo. There is no database.
- Do not run `npm run deploy:demo:full` — that command does not exist, because a “full” release migrates Neon.

## Abuse limits already in this environment

- Public room create is same-origin plus `CLIENT_API_KEY`.
- Party lobbies only: no custom join codes, no kart lobbies, no rehearsals.
- At most 32 listed rooms on the registry Durable Object.
- Create rate limit on that object (burst 4 per client, slow refill; global burst 20).
- At most 24 players in a room.
- Existing command rate limits on the room still apply.
- Admin catalogue, sample fill, developer routes, and `/api/auth/*` return 403.

## Unverified here

This document does not deploy for you. A first deploy on a new account may prompt Wrangler to enable Durable Objects or R2. Workers.dev subdomains are assigned by Cloudflare; this repository cannot know yours in advance.
