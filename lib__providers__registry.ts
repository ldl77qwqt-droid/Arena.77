import type { Capability } from "./types";
// One place that says which provider supplies what, and whether it is active.
// A provider is only enabled when its free plan really offers the feature and its key is configured.
export type Feature = "scores" | "standings" | "teams" | "squads" | "winners" | "headToHead" | "matchVenueReferee" |
  "players" | "transfers" | "events" | "lineups" | "xg" | "shotMap" | "heatmap" | "momentum" | "news";

interface Provider { id: string; name: string; enabled: () => boolean; limits: string; features: Feature[]; note?: string }

export const PROVIDERS: Provider[] = [
  { id: "football-data", name: "football-data.org", enabled: () => !!process.env.FOOTBALL_DATA_KEY,
    limits: "10 requests/min, 12 competitions",
    features: ["scores", "standings", "teams", "squads", "winners", "headToHead", "matchVenueReferee"],
    note: "Line-ups, cards and goal details are on its paid plans." },
  { id: "api-football", name: "API-Football", enabled: () => !!process.env.API_FOOTBALL_KEY && process.env.API_FOOTBALL_ENABLED === "1",
    limits: "100 requests/day on the free plan; account must allow your host IPs",
    features: ["players", "transfers", "events", "lineups", "squads"],
    note: "Adapter is ready; set API_FOOTBALL_KEY and API_FOOTBALL_ENABLED=1 once the account is active." },
  { id: "statsbomb", name: "StatsBomb Open Data", enabled: () => true,
    limits: "Static files, historical matches only, credit required",
    features: ["xg", "shotMap", "heatmap", "momentum", "lineups", "events"],
    note: "Selected past competitions, not live." },
  { id: "sportmonks", name: "Sportmonks", enabled: () => false,
    limits: "Free plan: Danish Superliga and Scottish Premiership only",
    features: [], note: "Evaluated, not connected: the free plan does not cover the leagues this site shows." },
];

export const providerFor = (f: Feature) => PROVIDERS.find(p => p.enabled() && p.features.includes(f));
export const capabilities = (): Capability[] => PROVIDERS.map(p => ({ id: p.id, name: p.name, enabled: p.enabled(), limits: p.limits, features: p.features, note: p.note }));
