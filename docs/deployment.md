# Deployment

[Home](../README.md) · [Documentation](README.md) · [Event runbook](event-runbook.md)

This file is the deployable configuration for byoq.example.com. One Worker serves the React assets and the API. A staging or production deploy publishes both in one `wrangler deploy`.

| Environment | Public origin                        | Worker name    |
| ----------- | ------------------------------------ | -------------- |
| Staging     | https://byoq-staging.example.com     | `byoq-staging` |
| Production  | https://byoq.example.com             | `byoq`         |
| Demo        | https://byoq-demo.humzab.workers.dev | `byoq-demo`    |

Staging and production hostnames are Worker custom domains (`workers_dev` false). The live demo Worker is `byoq-demo` on workers.dev with no custom domain; see [Live demo deployment](deploy-demo.md). Forks receive `https://byoq-demo.<your-subdomain>.workers.dev`. Leave `account_id` unset in `apps/api/wrangler.jsonc` so Wrangler uses `wrangler login` or `CLOUDFLARE_ACCOUNT_ID`. Point the custom-domain patterns at your own zone.

Pinned content for the current build:

| Item                   | Value                                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compatibility date     | `2026-09-22`                                                                                                                                             |
| Wrangler migration tag | `v1`, classes `PartyRoom` and `RoomCodeRegistry`                                                                                                         |
| Room SQLite schema     | `schema_meta` version 14, applied inside the room                                                                                                        |
| Archive schema         | version 2                                                                                                                                                |
| Question set           | `demo-2026-09-22`                                                                                                                                        |
| Scoring version        | `unreleased`                                                                                                                                             |
| Worker names           | local `byoq-local`, staging `byoq-staging`, production `byoq`, demo `byoq-demo`                                                                          |
| Public hosts           | staging `byoq-staging.example.com`, production `byoq.example.com`, demo `byoq-demo.humzab.workers.dev` (forks: `byoq-demo.<your-subdomain>.workers.dev`) |
| Media buckets          | `byoq-media-local`, `byoq-media-staging`, `byoq-media`, demo `byoq-media-demo`                                                                           |

`vars`, Durable Object bindings, R2 bindings, `secrets`, and `images` are repeated on each Wrangler environment. The `v1` migration is inherited. A later migration tag may add a class. It must not delete or recreate `PartyRoom` or `RoomCodeRegistry`. Room table changes stay additive inside `ensurePartySchema`. An unknown schema version throws. Do not delete the Durable Object database to recover.

<details>
<summary>On this page</summary>

- [Local](#local)
- [Staging and production releases](#staging-and-production-releases)
- [Production build](#production-build)
- [Rollback](#rollback)
- [Neon migrations](#neon-migrations)
- [R2](#r2)
- [Secret manifest](#secret-manifest)
- [Missing external setup](#missing-external-setup)
- [Diagnostics and recovery](#diagnostics-and-recovery)

</details>

## Local

```powershell
npm install
npm run auth:migrate -- --env local
npm run auth:seed -- --env local
npm run archive:migrate -- --env local
npm run content:check
npm run content:export
npm run dev
```

`npm run dev` serves http://localhost:5173. `npm run build` then `npm run preview` serves http://localhost:4173. With `DATABASE_URL` in `apps/api/.dev.vars`, local auth uses the Neon development branch. Without that URL, local auth uses PGlite. The local inbox is used only when `RESEND_API_KEY` is blank.

## Staging and production releases

**For production releases, use `bash release.sh` which enforces version bumping, clean tree, and all checks.**

The Vite plugin selects the Wrangler environment at build time. The release scripts set `CLOUDFLARE_ENV`, check the generated Worker name, and deploy that file. Passing `--env` only at deploy time does not retarget a build that was flattened as local.

### Staging releases

```powershell
npm run secrets-sync:staging
npm run db:migrate:staging
npm run deploy:staging
```

Or one command that migrates, then builds and deploys with the required secrets attached:

```powershell
npm run deploy:staging:full
```

### Production releases

**Recommended approach using release.sh:**

```powershell
bash release.sh --deploy=production
```

The `release.sh` script handles version bumping, requires master and a clean tree before the bump, runs checks, then deploys. After that point it sets `SKIP_GIT_CHECK=true` so generated artefacts from the bump/checks do not fail `release.ts`'s git check. `release.sh` does not accept `--skip-git-check`.

**Direct approach (bypasses version bumping):**

```powershell
npm run deploy:prod
```

**Production safeguards by command type:**

| Command type                                    | Clean master |
| ----------------------------------------------- | ------------ |
| deploy/full to production or both               | Required     |
| deploy/full to staging only, or any `--dry-run` | Not required |
| secrets-sync (any target)                       | Not required |
| standalone migrate (`db:migrate:*`)             | Not required |

Raw vendor commands (`npx wrangler deploy`, `npx wrangler secret put`, the auth and archive migration scripts run directly) are outside these safeguards.

There is no date freeze. The party-weekend production freeze (20 to 22 November) was removed at the owner's request on 18 November 2026. `--override-freeze` is still accepted so older scripts parse, and it does nothing. A deploy still restarts every room and drops every phone's connection, so avoid deploying while a game is running.

A git-check bypass (`SKIP_GIT_CHECK=true` or `--skip-git-check` on `release.ts`) should be used only from a trusted wrapper that has already required clean master. Direct `npm run deploy:prod` still reads git and fails closed if git is unavailable. Git is read only for a real production deploy: staging deploys and dry runs do not need it.

`npm run test:release` runs `release.ts` and `release.sh` against fake git, npm, npx, curl and gh, on Windows as well as Linux. It refuses to run a release command unless those fakes answer, and sets an invalid `CLOUDFLARE_API_TOKEN` so a real Wrangler could not use a saved login. The `release.sh` tests use a throwaway repository with a local bare remote.

The Vite environment directory stays `apps/web/dist/byoq_local` because that name comes from the top-level Worker. The script opens `apps/web/dist/byoq_local/wrangler.json` and refuses to continue unless `"name"` is `byoq-staging` and `"targetEnvironment"` is `staging`. A build that still has `"name": "byoq-local"` is the local build. Do not deploy it as staging.

Wrangler warns that the secret names are missing from `env.staging.vars`. That warning is expected. Those names are `secrets.required`, not vars. The build also warns that the secrets are not in the local environment. That does not mean they were created.

`npm run secrets-sync:staging` uploads the required names from `apps/api/.dev.vars.staging` with `wrangler secret bulk`. Empty values are rejected. Extra keys in that file are not uploaded. `npm run deploy:staging` does not upload secrets. `npm run deploy:staging:full` attaches them with `--secrets-file` on the same deploy as the new code.

`npm run deploy:both` and `npm run deploy:both:full` run staging and then production. Plain deploy commands (`deploy:staging`, `deploy:prod`, `deploy:both`) build and deploy directly without running the test suite (use `--checks` to opt in). Full commands (`deploy:staging:full`, `deploy:prod:full`, `deploy:both:full`) run the full test suite (typecheck, content preflight, unit tests, linter, release tests, and the isolated API suite `@byoq/api`), migrate the database schemas, and deploy with secrets attached (`--secrets-file`). Combined commands (`deploy:both` and `deploy:both:full`) build the web and Worker package once, deploy staging, retarget the generated `wrangler.json` for production from `apps/api/wrangler.jsonc`, and deploy the same build to production. `npm run release` retains its existing checks and tells the deploy command those checks have already run.

Add `-- --dry-run` to a secrets-sync or deploy command to check names or packaging without uploading, migrating or deploying. A deploy dry run builds the package but does not run the full pre-release check suite.

`--skip-checks` skips the pre-release checks when necessary. It works through both `npm run release -- ...` and the direct deploy commands. Packaging and generated Worker target checks still run.

## Production build

Do not run this until a production deploy is explicitly requested.

```powershell
npm run secrets-sync:prod
npm run db:migrate:prod
npm run deploy:prod
```

Or `npm run deploy:prod:full`. The generated worker name must be `byoq` and the custom domain must be `byoq.example.com`. Cloudflare creates the DNS record for the custom domain on deploy when `example.com` is in that account.

## Rollback

After a real deploy, and only for that environment. `--env staging` reads `apps/api/wrangler.jsonc` and targets the Worker named `byoq-staging`.

```powershell
npx wrangler rollback --env staging
npx wrangler versions list --env staging
```

Use `--env production` only when production has been deployed on purpose. Rollback restores the previous Worker version. It does not undo Durable Object storage, R2 objects, or Neon rows. It cannot cross a Durable Object class create or delete. Keep migration tags additive so a rollback stays possible.

## Neon migrations

These scripts read `apps/api/.dev.vars.staging` or `apps/api/.dev.vars.production`. They refuse to run when that file or `DATABASE_URL` is missing. They print the database host, not the connection string.

```powershell
npm run db:migrate:dev
npm run db:migrate:staging
npm run db:migrate:prod
```

Those commands run `auth:migrate` and `archive:migrate` for one environment. Seed remains separate: `npm run auth:seed -- --env staging`. Replace `staging` with `production` only for the production database. After adding an address to `ADMIN_EMAIL`, run seed again for that environment; existing administrator users are left unchanged. Archive migration is additive: version 1 gains the delivery tables and becomes version 2. A frozen publication is not rewritten. Do not run `archive:retain` during the event. That command deletes old archive rows and is not a recovery tool.

Neon project `26` in `aws-eu-west-2` has a `development`, `staging`, and `production` branch. Better Auth tables, `room_credential`, and the verified administrator users are applied on all three. The development branch also has the local inbox table. Each gitignored vars file holds that branch's pooled `DATABASE_URL`. `BETTER_AUTH_URL` is still blank, so staging and production auth stays unavailable until it matches the public origin.

## R2

`byoq-media-staging` and `byoq-media` exist on the host's personal Cloudflare account, with location hint `weur`. Local development still simulates `byoq-media-local` and does not use a remote bucket.

```powershell
npx wrangler r2 bucket lifecycle set byoq-media-staging --file apps/api/r2-lifecycle.json -y
npx wrangler r2 bucket cors set byoq-media-staging --file apps/api/r2-cors.json -y
```

`r2-lifecycle.json` expires the `tmp/` prefix after one day. Accepted objects are not deleted by that rule. `r2-cors.json` allows `http://localhost:5173`, `http://localhost:4173`, `https://byoq-staging.example.com`, and `https://byoq.example.com`. The same policies are already applied to `byoq-media`. Browser uploads still need an R2 S3 API token in `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, and `R2_SECRET_ACCESS_KEY`. Those tokens are created in the R2 dashboard and are not stored in this repository.

The `IMAGES` binding is declared on the staging and production environments. It is not declared on the local config. It has not been attached to an account, and Cloudflare Images has not been called.

## Secret manifest

Names only. Prefer `npm run secrets-sync:staging` after filling `apps/api/.dev.vars.staging`. To set one name by hand, use `npx wrangler secret put NAME --env staging` and paste the value on stdin. Do not put the value on the command line or in `wrangler.jsonc`.

- `ADMIN_EMAIL` — comma-separated administrator allow-list (`admin@example.com,admin@example.com`). A single address still works. After changing it, upload the secret and run `npm run auth:seed -- --env staging` (or `--env production`).
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `DATABASE_URL`
- `RESEND_API_KEY`
- `RESEND_FROM`
- `R2_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `EMAIL_TEST_RECIPIENT`
- `CLIENT_API_KEY`

`CLIENT_API_KEY` must match `VITE_CLIENT_API_KEY` in the matching `.env.{env}` file used at build time. Rotate both together with `npm run client-api-key:rotate -- --env staging`, rebuild, then sync secrets. The SPA embeds the Vite value in the client bundle. This blocks casual direct API access; it is not a hidden server secret.

The live demo Worker (`npm run deploy:demo`) requires only `CLIENT_API_KEY`. Postgres and email secrets stay unset. `deploy:demo` attaches that key from `apps/api/.dev.vars.demo` with `--secrets-file` so a first deploy works before the Worker exists. See [Live demo deployment](deploy-demo.md).

`EMAIL_TEST_RECIPIENT` is required on staging. Results mail is sent only to that address; if the name is unset, delivery refuses to send. Local development can opt into the same restriction by setting it. Production always sends to the requested guest address, even if an old test-recipient binding remains. Admin sign-in is not limited by this setting. This source change takes effect when deployed; it does not inspect or remove any existing secret.

An empty string in `vars` would replace a secret on the next deploy. Staging and production `vars` therefore contain only `APP_ENV` and `MEDIA_BUCKET_NAME`. Local `vars` still include empty placeholders so local development and type generation stay explicit.

`BETTER_AUTH_URL` must be the public origin for that environment: `https://byoq-staging.example.com` or `https://byoq.example.com`. The release scripts refuse any other value. `npm run env:sync` writes those defaults only when the key is missing.

## Missing external setup

- A Cloudflare account that belongs to this birthday project, `wrangler login` against that account, and the `example.com` zone on that account so the custom domains can attach.
- The staging Worker and both SQLite Durable Objects. The staging and production R2 buckets exist, with lifecycle and CORS applied.
- An R2 S3 API token written into the gitignored vars files for presigned browser uploads.
- Images enabled for the account so the `IMAGES` binding can run.
- Worker secrets are not on Cloudflare yet. `ADMIN_EMAIL`, `BETTER_AUTH_SECRET`, and `DATABASE_URL` are in the gitignored vars files. `npm run secrets-sync:staging` rejects empty required values, so set `BETTER_AUTH_URL` and `RESEND_FROM` before uploading. Run that only after `wrangler login` is the birthday account.
- `BETTER_AUTH_URL` is blank. Staging must be `https://byoq-staging.example.com` and production `https://byoq.example.com`. Until then those environments return 503 for auth.
- `RESEND_FROM` is blank. Set a verified from-address before a magic link can be emailed. Local lists the link on `/admin` only when `RESEND_API_KEY` is blank.
- One explicit `EMAIL_TEST_RECIPIENT` on staging.
- The first staging deploy creates https://byoq-staging.example.com. Do not reuse another project's hostname.

## Diagnostics and recovery

Authenticated host routes, same origin, control cookie:

- `GET /api/rooms/:gameId/diagnostics` returns phase, connection counts, scheduler jobs without payloads, media counts, archive status, and delivery counts. Failures are redacted. The test recipient address is not returned.
- `GET /api/rooms/:gameId/summary` returns a score-summary markdown file.
- Host actions `release-stuck-media` and `retry-delivery` are on `POST /api/rooms/play`.

`release-stuck-media` returns an expired upload lease to open. A lease that is still inside its 30 seconds stays leased. Accepted objects are not deleted. The guest sends the file again.

`retry-delivery` retries failed and uncertain jobs, up to 20, while attempts are under 8. It reuses the stored idempotency key. The same host request does not send a second time. A crash after the provider accepts and before the receipt can send again with that same key.

There is no routine command that wipes a room or a database.
