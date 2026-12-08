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

## Write questions

1. Duplicate or edit `apps/api/src/questions/packs/example/`.
2. Add `apps/api/src/questions/packs/<pack>/<id>.ts` using a helper in `apps/api/src/questions/authoring.ts`.
3. Register it on `catalogue` in `manifest.ts`. Put the id in `order` when it is ready to play.
4. Set the party name, host, presenter, and default theme in `apps/api/src/questions/party-config.ts`.
5. Run `npm run content:check`. Optionally `npm run content:export` for offline answer keys.

Coding agents: see [AGENTS.md](AGENTS.md), [docs/question-authoring.md](docs/question-authoring.md), and `.cursor/rules/byoq-packs.mdc`.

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

See [docs/deployment.md](docs/deployment.md) for the secret list and Worker names.

## Configuration

| Environment | How it is selected                                            | `APP_ENV`    |
| ----------- | ------------------------------------------------------------- | ------------ |
| Local       | Top level of `apps/api/wrangler.jsonc`, used by `npm run dev` | `local`      |
| Staging     | `CLOUDFLARE_ENV=staging` at build time                        | `staging`    |
| Production  | `CLOUDFLARE_ENV=production` at build time                     | `production` |

One Worker serves the React app and the API. Durable Object classes are `PartyRoom` and `RoomCodeRegistry`.

## License

MIT. See [LICENSE](LICENSE). Copyright BYOQ contributors.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
