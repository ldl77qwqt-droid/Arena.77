# ARENA X (starter)
Football + basketball hub. Live center (polls every 20s), Today / Tomorrow / Next week in Baghdad time (Asia/Baghdad), standings, top scorers, UI in ar/en/fr/es/tr (Arabic is RTL).

## Setup
1. `npm install`
2. `cp .env.example .env.local` and set `API_SPORTS_KEY` (api-sports.io; one key covers football + basketball). Keys stay server-side in `app/api/*`.
3. Verify league coverage in your plan before relying on it (dashboard > coverage).
4. Supabase: create a project, run `supabase/schema.sql`, add URL + anon key to env.
5. `npm run dev`

## Deploy (Vercel)
Import the repo, add the same env vars, deploy.

## Notes
- No fake data: if the key is missing or the provider fails, the UI shows an error.
- Live data is cached 15s server-side (near real-time, not instant); other ranges 5 min. The UI shows last update time.
- Not yet built: match detail (events/lineups), WebSockets, auth UI, notifications delivery, calendar views, search, news, 3D.
- Standings/scorers: enter the provider league ID (e.g. 39 Premier League, 140 La Liga, 307 Saudi Pro League)..
.
