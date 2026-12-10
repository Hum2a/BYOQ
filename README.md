# BYOQ — Bring Your Own Questions

A hosted party quiz engine: guests play on their phones, a projector follows the room, and a host runs the show from `/admin`. Fork it, fill in your own questions, and deploy it on your Cloudflare account.

| Play                            | Present                     | Control              |
| :------------------------------ | :-------------------------- | :------------------- |
| Guests join on phones (`/play`) | Projector stage (`/screen`) | Host desk (`/admin`) |

Mechanics include multiple choice, polls, sliders, typed answers, rankings, quote-sort (“Who said it?”), votes, map guess, Wordle, chess, kart, trolls, and a photo wall. The shipped **example pack** is fake trivia plus one of each round type, with placeholder names (Alex, Sam).

## Quick start

```bash
npm install
npm run setup
npm run dev
```

Open http://localhost:5173

| Route     | What you should see                               |
| --------- | ------------------------------------------------- |
| `/`       | Guest phone. Join with a code and a nickname.     |
| `/screen` | Projector. Pair with the code from Live controls. |
| `/admin`  | Host sign-in. Local mail stays on this machine.   |

`npm run setup` installs dependencies, creates gitignored environment files from the example templates, generates a local client API key when one is missing, copies agent instructions, generates Worker types, then migrates and seeds the local database. It does not deploy.

## Live demo

A public workers.dev deployment of the example pack, with no admin login and no email:

`https://byoq-demo.humzab.workers.dev`

Host a room from the home page, then join on a phone with the code. Photo uploads, catalogue editing, and magic-link sign-in are switched off.

[Fork it / Use this template](https://github.com/Hum2a/BYOQ) and follow [docs/deploy-demo.md](docs/deploy-demo.md) to put your own demo on your Cloudflare account (`npm run deploy:demo`). Forks get their own `https://byoq-demo.<your-subdomain>.workers.dev` URL. Postgres and Resend are not required for that environment.

## Write questions

```bash
npm run new-pack -- quiz-night
```

That scaffolds `apps/api/src/questions/packs/quiz-night/` (typed `hello.ts` + `manifest.ts`) and registers it in `apps/api/src/questions/registry.ts`.

1. Edit or add `apps/api/src/questions/packs/<pack>/<id>.ts` using a helper in `apps/api/src/questions/authoring.ts`.
2. Register each question on `catalogue` in that pack’s `manifest.ts`. Put the id in `order` when it is ready to play.
3. Set the party name, host, presenter, and default theme in `apps/api/src/questions/party-config.ts`.
4. Run `npm run content:check`. Optionally `npm run content:export` for offline answer keys.

A fresh clone only needs the README steps and the `.example` env files (`npm install`, then `npm run setup`, then `npm run dev`). Do not commit `.dev.vars` or `.env`.

Coding agents: see [AGENTS.md](AGENTS.md), [docs/question-authoring.md](docs/question-authoring.md), and `.cursor/rules/byoq-packs.mdc`.

## Write your questions with AI

Paste this into Cursor, Codex, or another coding agent in a checkout of this repo:

```
Add a BYOQ question pack for my party.

Run `npm run new-pack -- <slug>` if the pack folder does not exist yet.
Read docs/question-authoring.md and apps/api/src/questions/authoring.ts.
Put files in apps/api/src/questions/packs/<slug>/. Use an existing helper
(choice, typed, slider, rank, vote, guess, duel, finale, wordle, map-guess,
kart, chess). Speaker names for “Who said it?” come from the question’s tiers.
Set party name, host, presenter and default theme in
apps/api/src/questions/party-config.ts.
Do not invent real people, photos, or answer keys. Use { missing: … } when a
fact is unknown. Register ready questions on catalogue and order.
Run npm run content:check.

My party: <name>
Host: <name>
Presenter: <name>
Rounds I want:
- …
```

## Checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test:unit
npm run test -w @byoq/api
npm run content:check
npm run build
```

`npm run lint` includes folder allowlists. `npm run build` also runs the web gzip budget check.

## Deploy your own (Cloudflare)

1. Create a Cloudflare account and run `npx wrangler login`.
2. Copy `apps/api/.dev.vars.example` → `apps/api/.dev.vars` (and `.staging` / `.production` as needed). Fill secrets locally; never commit them.
3. Copy `.env.example` the same way. `npm run env:sync` can create missing files without overwriting values.
4. Edit `apps/api/wrangler.jsonc`: worker names, custom domains (`example.com` placeholders), and R2 bucket names. Leave `account_id` unset so Wrangler uses your login or `CLOUDFLARE_ACCOUNT_ID`.
5. Provision Neon (auth/archive), R2 (photos), and Resend (magic links) for your account. Bindings are named in `wrangler.jsonc`.
6. Seed an administrator: set `ADMIN_EMAIL` and run `npm run auth:seed -- --env local` (and the matching command after uploading staging/production secrets).
7. Deploy with `npm run deploy:staging` or `npm run deploy:prod` when you are ready. This repository does not ship a Cloudflare account, zone, or Durable Object id.

For a public workers.dev demo (no custom domain, no Postgres, no email), see [docs/deploy-demo.md](docs/deploy-demo.md) and `npm run deploy:demo`.

See [docs/deployment.md](docs/deployment.md) for the secret list and Worker names.

## Configuration

| Environment | How it is selected                                            | `APP_ENV`    |
| ----------- | ------------------------------------------------------------- | ------------ |
| Local       | Top level of `apps/api/wrangler.jsonc`, used by `npm run dev` | `local`      |
| Staging     | `CLOUDFLARE_ENV=staging` at build time                        | `staging`    |
| Production  | `CLOUDFLARE_ENV=production` at build time                     | `production` |
| Demo        | `CLOUDFLARE_ENV=demo` (`npm run deploy:demo`)                 | `demo`       |

One Worker serves the React app and the API. Durable Object classes are `PartyRoom` and `RoomCodeRegistry`.

## License

MIT. See [LICENSE](LICENSE). Copyright BYOQ contributors.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
