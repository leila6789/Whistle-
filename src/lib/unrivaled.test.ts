import { describe, expect, it } from "vitest";

import {
  CLUBS,
  PLAYER_POOL,
  SCHEDULE_2027,
  STANDINGS_2026,
  clubBySlug,
} from "@/lib/unrivaled-data";
import { gamesForClub, normalizeSportsDbEvent, slugFromName, snapshotLive } from "@/lib/unrivaled";

describe("unrivaled snapshot", () => {
  it("has eight clubs of six, plus a six-player pool", () => {
    expect(CLUBS).toHaveLength(8);
    for (const club of CLUBS) {
      expect(club.roster).toHaveLength(6);
    }
    expect(PLAYER_POOL).toHaveLength(6);
    const names = CLUBS.flatMap((club) => club.roster.map((player) => player.name));
    expect(new Set(names).size).toBe(48);
  });

  it("keeps the official 2026 standings order and records", () => {
    expect(STANDINGS_2026.map((row) => row.slug)).toEqual([
      "phantom",
      "mist",
      "laces",
      "rose",
      "breeze",
      "vinyl",
      "lunar-owls",
      "hive",
    ]);
    expect(STANDINGS_2026[0]).toMatchObject({ wins: 11, losses: 3 });
    expect(clubBySlug("mist")?.season2026).toEqual({ wins: 10, losses: 4, place: 2 });
  });

  it("lists 56 regular-season games and 14 for each club", () => {
    expect(SCHEDULE_2027).toHaveLength(56);
    for (const club of CLUBS) {
      expect(gamesForClub(club.slug)).toHaveLength(14);
    }
    expect(SCHEDULE_2027[0]).toMatchObject({
      date: "2027-01-08",
      first: "phantom",
      second: "mist",
      timeEt: "7:00 PM ET",
    });
  });
});

describe("thesportsdb guard", () => {
  it("accepts only known Unrivaled club names", () => {
    expect(slugFromName("Mist BC")).toBe("mist");
    expect(slugFromName("Lunar Owls BC")).toBe("lunar-owls");
    expect(slugFromName("Boston Celtics")).toBeNull();
  });

  it("converts a UTC tip to Eastern time and drops unknown teams", () => {
    const game = normalizeSportsDbEvent({
      strHomeTeam: "Phantom BC",
      strAwayTeam: "Mist BC",
      strTimestamp: "2027-01-09T00:00:00",
      intHomeScore: null,
      intAwayScore: null,
      strVenue: "TD Garden",
    });
    expect(game).toMatchObject({
      dateEt: "2027-01-08",
      first: "phantom",
      second: "mist",
      status: "scheduled",
    });
    expect(
      normalizeSportsDbEvent({
        strHomeTeam: "Wigan Athletic",
        strAwayTeam: "Mist BC",
        strTimestamp: "2027-01-09T00:00:00",
      }),
    ).toBeNull();
  });

  it("falls back to the saved opener and championship", () => {
    const live = snapshotLive();
    expect(live.source).toBe("snapshot");
    expect(live.next?.first).toBe("phantom");
    expect(live.last).toMatchObject({ firstScore: 80, secondScore: 74, status: "final" });
  });
});
