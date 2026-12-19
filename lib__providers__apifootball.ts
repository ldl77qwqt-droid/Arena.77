// API-Football adapter (primary source for players, transfers, line-ups and events).
// Inactive until API_FOOTBALL_KEY is set and API_FOOTBALL_ENABLED=1. Written against the public v3 docs, not yet run against a live account.
const BASE = "https://v3.football.api-sports.io";
export class ProviderError extends Error { constructor(msg: string, public status = 502) { super(msg); } }

export async function af(path: string, revalidate: number) {
  const key = process.env.API_FOOTBALL_KEY;
  if (!key || process.env.API_FOOTBALL_ENABLED !== "1") throw new ProviderError("API-Football is not enabled", 503);
  const r = await fetch(BASE + path, { headers: { "x-apisports-key": key }, next: { revalidate } });
  if (r.status === 429) throw new ProviderError("Rate limit reached", 429);
  if (!r.ok) throw new ProviderError("API-Football HTTP " + r.status);
  const j = await r.json();
  const errs = j.errors && (Array.isArray(j.errors) ? j.errors : Object.values(j.errors));
  if (errs?.length) throw new ProviderError(String(errs[0]));
  return j.response as any[];
}
export const squadWithNumbers = (teamId: number) => af(`/players/squads?team=${teamId}`, 21600);
export const playerTransfers = (playerId: number) => af(`/transfers?player=${playerId}`, 86400);
export const fixtureLineups = (fixtureId: number) => af(`/fixtures/lineups?fixture=${fixtureId}`, 300);
export const fixtureEvents = (fixtureId: number) => af(`/fixtures/events?fixture=${fixtureId}`, 60);
