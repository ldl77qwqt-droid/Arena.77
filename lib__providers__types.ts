// Shared shapes for the match analytics provided by the StatsBomb adapter.
export interface Shot { t: 0 | 1; x: number; y: number; xg: number; o: string; m: number; p: string }
export interface TimelineItem { m: number; t: 0 | 1; k: "goal" | "yellow" | "red" | "sub"; p: string; q?: string }
export interface TeamStats { name: string; goals: number; shots: number; onTarget: number; xg: number; xa: number; bigChances: number; passes: number; passesOk: number; keyPasses: number; defensive: number }
export interface PlayerStats { name: string; t: 0 | 1; shots: number; xg: number; xa: number; keyPasses: number; passes: number; passesOk: number; defensive: number }
export interface XI { formation: string | null; players: { name: string; number: number | null; position: string }[] }
export interface MatchSummary {
  teams: [TeamStats, TeamStats]; players: PlayerStats[]; shots: Shot[]; timeline: TimelineItem[];
  momentum: { from: number; h: number; a: number }[];
  heat: { team: [number[], number[]]; players: { name: string; t: 0 | 1; cells: number[] }[] };
  xi: [XI | null, XI | null]; minutes: number;
}
export interface Capability { id: string; name: string; enabled: boolean; limits: string; features: string[]; note?: string }
