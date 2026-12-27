import type { Metadata } from "next";
import Link from "next/link";

import { LeagueSwitch } from "@/components/league-switch";
import { Shell } from "@/components/shell";
import { UnrivaledLiveBoard } from "@/components/unrivaled-live";
import {
  CLUBS,
  HISTORY,
  UNRIVALED_SNAPSHOT_DATE,
  UNRIVALED_SOURCES,
} from "@/lib/unrivaled-data";

export const metadata: Metadata = {
  title: "Unrivaled — Whistle",
  description: "Unrivaled 3-on-3 basketball, in plain English. Not affiliated with the league.",
};

const LINKS = [
  { href: "/unrivaled/rules", label: "How a game works" },
  { href: "/unrivaled/clubs", label: "Clubs and rosters" },
  { href: "/unrivaled/schedule", label: "Season 3 schedule" },
  { href: "/unrivaled/standings", label: "2026 standings and stats" },
  { href: "/unrivaled/final", label: "2026 championship, explained" },
];

export default function UnrivaledPage() {
  return (
    <Shell>
      <div className="pt-5">
        <p className="font-display text-sm uppercase tracking-[0.16em]">Unrivaled, in plain English</p>
        <h1 className="font-display mt-1 text-5xl font-semibold uppercase leading-none tracking-wide">
          3-on-3, full court
        </h1>
        <LeagueSwitch current="unrivaled" />
        <p className="mt-3 max-w-xl text-[16px] leading-6">
          A women’s pro league founded by Napheesa Collier and Breanna Stewart. Three players a side, a shorter court, and a fourth quarter with no clock. Season 3 tips Friday, January 8, 2027.
        </p>
        <p className="mt-3 text-sm text-[#1c140c]/70">
          Saved snapshot · {UNRIVALED_SNAPSHOT_DATE}. Season 3 has not started, so there is no 2027 standing yet.
        </p>
      </div>

      <UnrivaledLiveBoard />

      <nav className="paper mt-5 border border-[#1c140c]">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-baseline justify-between gap-3 border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0"
          >
            <span className="font-display text-xl uppercase tracking-wide">{link.label}</span>
            <span className="font-display text-sm uppercase tracking-wide">Open</span>
          </Link>
        ))}
      </nav>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">Eight clubs</h2>
        <ul className="paper mt-3 border border-[#1c140c]">
          {CLUBS.map((club) => (
            <li key={club.slug} className="border-b border-[#1c140c]/15 last:border-b-0">
              <Link href={`/unrivaled/clubs/${club.slug}`} className="flex items-baseline justify-between gap-3 px-4 py-3">
                <div>
                  <p className="font-display text-2xl font-semibold uppercase leading-none">{club.shortName}</p>
                  <p className="mt-1 text-xs text-[#1c140c]/65">
                    {club.coach} · 2026: {club.season2026.wins}–{club.season2026.losses}
                  </p>
                </div>
                <span className="font-display text-sm uppercase tracking-wide">Roster</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-semibold uppercase tracking-wide">Two champions so far</h2>
        <ul className="paper mt-3 border border-[#1c140c]">
          {HISTORY.champions.map((row) => (
            <li key={row.year} className="border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0">
              <p className="font-display text-xl uppercase">{row.year} · {row.club}</p>
              <p className="mt-1 text-sm">{row.score} · {row.date} · MVP {row.mvp}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-8 text-xs leading-5 text-[#1c140c]/60">
        Rosters, schedule, standings, and the championship recap come from public Unrivaled pages, saved {UNRIVALED_SNAPSHOT_DATE}. Rules also cite{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.espnRules}>ESPN</a>
        {" "}and{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.apRules}>AP</a>.
        Live checks use TheSportsDB. Whistle is not affiliated with Unrivaled, the NBA, or ESPN.
      </footer>
    </Shell>
  );
}
