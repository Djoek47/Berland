# Store content without a game update

A store owner's approved content goes live in the game with no new build. The website signs one short notice; the game reads it every minute. The rules are in `lib/live/`, the same files Faberland's own computer uses.

Settings, entered by the owner in Vercel and never in a chat:

| Name | What |
| --- | --- |
| `LIVE_CHANNEL` | `test`, later `live` |
| `LIVE_PUBLISH_KEY` | The publish key. Without it every route answers "closed" |
| `LIVE_APPROVAL_KEYS` | Public halves of the approval keys, with commas. Never the approval key itself |
| `LIVE_HOSTS` | The `hosts` list from `live.config.json`. The first one must take uploads over https |
| `LIVE_TEAM_KEY`, `CRON_SECRET` | 32 letters or more each |

| Call | Who | What |
| --- | --- | --- |
| `GET /api/live/head` | everybody | The signed notice. Cached for 20 seconds |
| `GET /api/live/mine` | a signed-in owner or renter | Their approved packages, and which one is live |
| `POST /api/live/publish` `{id}` | the same | Makes one live |
| `POST /api/live/desk` | Faberland's computer | What `live.mjs` sends |
| `POST /api/live/renew` | a daily job, with `Authorization: Bearer <CRON_SECRET>` | Keeps the notice valid |

When a store is added, link it to its place: Redis hash `faberland:live:places`, store id to place id. The daily job is not set up yet. Tested by `node test/inventory.mjs` with made-up keys and hosts on this computer only.
