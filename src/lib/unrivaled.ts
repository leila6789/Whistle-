import {
  CHAMPIONSHIP_2026,
  CLUBS,
  SCHEDULE_2027,
  UNRIVALED_SNAPSHOT_DATE,
  clubName,
  type ClubSlug,
  type UnrivaledGame,
} from "@/lib/unrivaled-data";

const SPORTSDB_NEXT =
  "https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=5622";
const SPORTSDB_PAST =
  "https://www.thesportsdb.com/api/v1/json/123/eventspastleague.php?id=5622";

const CLUB_ALIASES: Record<string, ClubSlug> = {
  breeze: "breeze",
  "breeze bc": "breeze",
  hive: "hive",
  "hive bc": "hive",
  laces: "laces",
  "laces bc": "laces",
  "lunar owls": "lunar-owls",
  "lunar owls bc": "lunar-owls",
  mist: "mist",
  "mist bc": "mist",
  phantom: "phantom",
  "phantom bc": "phantom",
  rose: "rose",
  "rose bc": "rose",
  vinyl: "vinyl",
  "vinyl bc": "vinyl",
};

export type LiveGame = {
  dateEt: string;
  timeEt: string;
  first: ClubSlug;
  second: ClubSlug;
  firstScore: number | null;
  secondScore: number | null;
  venue: string;
  status: "scheduled" | "final";
};

export type UnrivaledLive = {
  source: "thesportsdb" | "snapshot";
  fetchedAt: string | null;
  next: LiveGame | null;
  last: LiveGame | null;
  note: string;
};

type SportsDbEvent = {
  strHomeTeam?: string;
  strAwayTeam?: string;
  intHomeScore?: string | number | null;
  intAwayScore?: string | number | null;
  strTimestamp?: string;
  dateEvent?: string;
  strTime?: string;
  strVenue?: string;
  strStatus?: string;
  strSeason?: string;
};

export function slugFromName(name: string | undefined): ClubSlug | null {
  if (!name) return null;
  return CLUB_ALIASES[name.trim().toLowerCase()] ?? null;
}

function scoreOf(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function etParts(iso: string): { dateEt: string; timeEt: string } | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const dateEt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  const timeEt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
  return { dateEt, timeEt };
}

export function normalizeSportsDbEvent(raw: SportsDbEvent): LiveGame | null {
  const home = slugFromName(raw.strHomeTeam);
  const away = slugFromName(raw.strAwayTeam);
  if (!home || !away || home === away) return null;
  const stamp = raw.strTimestamp || (raw.dateEvent && raw.strTime ? `${raw.dateEvent}T${raw.strTime}` : raw.dateEvent);
  if (!stamp) return null;
  const utc = /Z$|[+-]\d{2}:\d{2}$/.test(stamp) ? stamp : stamp.includes("T") ? `${stamp}Z` : `${stamp}T00:00:00Z`;
  const parts = etParts(utc);
  if (!parts) return null;
  const homeScore = scoreOf(raw.intHomeScore);
  const awayScore = scoreOf(raw.intAwayScore);
  const final = homeScore !== null && awayScore !== null;
  return {
    dateEt: parts.dateEt,
    timeEt: parts.timeEt,
    first: home,
    second: away,
    firstScore: homeScore,
    secondScore: awayScore,
    venue: raw.strVenue || "",
    status: final ? "final" : "scheduled",
  };
}

async function sportsDb(url: string): Promise<SportsDbEvent[]> {
  const response = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`TheSportsDB returned ${response.status}`);
  const data = (await response.json()) as { events?: SportsDbEvent[] | null };
  return data.events ?? [];
}

export function snapshotLive(): UnrivaledLive {
  const opener = SCHEDULE_2027[0];
  return {
    source: "snapshot",
    fetchedAt: null,
    next: {
      dateEt: opener.date,
      timeEt: opener.timeEt ?? "Time TBD",
      first: opener.first,
      second: opener.second,
      firstScore: null,
      secondScore: null,
      venue: opener.venue,
      status: "scheduled",
    },
    last: {
      dateEt: "2026-03-04",
      timeEt: "9:30 PM ET",
      first: CHAMPIONSHIP_2026.winner,
      second: CHAMPIONSHIP_2026.loser,
      firstScore: CHAMPIONSHIP_2026.winnerScore,
      secondScore: CHAMPIONSHIP_2026.loserScore,
      venue: "Sephora Arena",
      status: "final",
    },
    note: `Saved snapshot from ${UNRIVALED_SNAPSHOT_DATE}. Season 3 tips January 8, 2027.`,
  };
}

export async function fetchUnrivaledLive(): Promise<UnrivaledLive> {
  const fallback = snapshotLive();
  try {
    const [nextRaw, pastRaw] = await Promise.all([sportsDb(SPORTSDB_NEXT), sportsDb(SPORTSDB_PAST)]);
    const next = nextRaw.map(normalizeSportsDbEvent).find(Boolean) ?? null;
    const last = pastRaw.map(normalizeSportsDbEvent).find((game) => game?.status === "final") ?? null;
    if (!next && !last) return fallback;
    return {
      source: "thesportsdb",
      fetchedAt: new Date().toISOString(),
      next: next ?? fallback.next,
      last: last ?? fallback.last,
      note: "Live scores and the next tip come from TheSportsDB, a free community feed. Club names are checked against the eight Unrivaled clubs. If a name does not match, Whistle keeps the saved snapshot.",
    };
  } catch {
    return fallback;
  }
}

export function gamesForClub(slug: ClubSlug): UnrivaledGame[] {
  return SCHEDULE_2027.filter((game) => game.first === slug || game.second === slug);
}

export function formatGameDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00-05:00`);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function matchupLabel(game: { first: ClubSlug; second: ClubSlug }): string {
  return `${clubName(game.first)} vs ${clubName(game.second)}`;
}

export function clubCount(): number {
  return CLUBS.length;
}
