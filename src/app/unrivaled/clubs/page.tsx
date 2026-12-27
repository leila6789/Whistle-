import type { Metadata } from "next";
import Link from "next/link";

import { Shell } from "@/components/shell";
import { CLUBS, PLAYER_POOL, UNRIVALED_SNAPSHOT_DATE, UNRIVALED_SOURCES } from "@/lib/unrivaled-data";

export const metadata: Metadata = {
  title: "Unrivaled clubs — Whistle",
};

export default function UnrivaledClubsPage() {
  return (
    <Shell>
      <p className="font-display mt-5 text-sm uppercase tracking-[0.16em]">
        <Link href="/unrivaled" className="underline-offset-2 hover:underline">Unrivaled</Link>
        {" · "}clubs
      </p>
      <h1 className="font-display mt-1 text-5xl font-semibold uppercase leading-none">2027 rosters</h1>
      <p className="mt-3 max-w-xl text-sm leading-6">
        Eight clubs, six players each. Saved from the league’s November 4, 2026 roster release and the players page, checked {UNRIVALED_SNAPSHOT_DATE}.
      </p>
      <ul className="paper mt-5 border border-[#1c140c]">
        {CLUBS.map((club) => (
          <li key={club.slug} className="border-b border-[#1c140c]/15 last:border-b-0">
            <Link href={`/unrivaled/clubs/${club.slug}`} className="block px-4 py-3">
              <p className="font-display text-2xl font-semibold uppercase leading-none">{club.name}</p>
              <p className="mt-1 text-sm">{club.roster.map((player) => player.name).join(" · ")}</p>
              <p className="mt-1 text-xs text-[#1c140c]/60">Coach {club.coach}</p>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="font-display mt-8 text-2xl font-semibold uppercase">Player pool</h2>
      <p className="mt-2 text-sm leading-6">
        These six practice with the league and join a club only if they are assigned, for example after an injury.
      </p>
      <ul className="paper mt-3 border border-[#1c140c]">
        {PLAYER_POOL.map((player) => (
          <li key={player.name} className="flex justify-between border-b border-[#1c140c]/15 px-4 py-2.5 last:border-b-0">
            <span>{player.name}</span>
            <span className="text-sm text-[#1c140c]/60">{player.position} · {player.height}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-5 text-[#1c140c]/60">
        Sources:{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.rostersNews}>roster release</a>
        {", "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.players}>players page</a>
        {", "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.poolNews}>player pool release</a>.
      </p>
    </Shell>
  );
}
