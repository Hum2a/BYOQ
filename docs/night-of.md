# Night of — operator sheet

Print this page. Fill in your venue, Wi-Fi, and join code.

The **host** runs **Live controls** at `/admin`. The **presenter** pairs a phone from `/screen` (or the presenter route) using the code in Live controls. Guests join on `/play`.

Party identity (name, host, presenter, theme) is `apps/api/src/questions/party-config.ts`. The running order is `apps/api/src/questions/packs/example/manifest.ts`.

| Before doors                                        | During                                                      | After                                       |
| --------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------- |
| Create a lobby. Put the join code on the projector. | **Start party pack** when people are in. Advance each beat. | Podium, photo wall, optional results email. |

Keep the answer key off the projector. Pause is always available if a phone or the venue Wi-Fi drops.

Export a fresh running order with `npm run content:export` after you change the pack.
