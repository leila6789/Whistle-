import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Shell } from "@/components/shell";
import { CLUBS, UNRIVALED_SNAPSHOT_DATE, clubBySlug, clubName } from "@/lib/unrivaled-data";
import { formatGameDate, gamesForClub } from "@/lib/unrivaled";

export function generateStaticParams() {
  return CLUBS.map((club) => ({ slug: club.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const club = clubBySlug(slug);
  return { title: club ? `${club.name} — Whistle` : "Club — Whistle" };
}

export default async function ClubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const club = clubBySlug(slug);
  if (!club) notFound();
  const games = gamesForClub(club.slug);

  return (
    <Shell>
      <p className="font-display mt-5 text-sm uppercase tracking-[0.16em]">
        <Link href="/unrivaled/clubs" className="underline-offset-2 hover:underline">Clubs</Link>
        {" · "}2027
      </p>
      <h1 className="font-display mt-1 text-5xl font-semibold uppercase leading-none">{club.name}</h1>
      <p className="mt-3 text-sm leading-6">
        Head coach {club.coach}. 2026 regular season: {club.season2026.wins}–{club.season2026.losses}, No. {club.season2026.place}.
      </p>

      <h2 className="font-display mt-6 text-2xl font-semibold uppercase">Roster</h2>
      <ul className="paper mt-3 border border-[#1c140c]">
        {club.roster.map((player) => (
          <li key={player.name} className="flex items-baseline justify-between border-b border-[#1c140c]/15 px-4 py-2.5 last:border-b-0">
            <span className="font-display text-xl uppercase">{player.name}</span>
            <span className="text-sm text-[#1c140c]/60">{player.position} · {player.height}</span>
          </li>
        ))}
      </ul>

      <h2 className="font-display mt-6 text-2xl font-semibold uppercase">2026 leaders</h2>
      <p className="mt-1 text-xs text-[#1c140c]/60">From that club’s 2026 season, not the 2027 roster.</p>
      <ul className="paper mt-3 border border-[#1c140c] text-sm">
        <li className="border-b border-[#1c140c]/15 px-4 py-2.5">Points · {club.leaders2026.points}</li>
        <li className="border-b border-[#1c140c]/15 px-4 py-2.5">Rebounds · {club.leaders2026.rebounds}</li>
        <li className="px-4 py-2.5">Assists · {club.leaders2026.assists}</li>
      </ul>

      <h2 className="font-display mt-6 text-2xl font-semibold uppercase">Season 3 games</h2>
      <ol className="paper mt-3 border border-[#1c140c]">
        {games.map((game) => (
          <li key={game.id} className="border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0">
            <p className="font-display text-xl uppercase leading-none">
              {clubName(game.first)} vs {clubName(game.second)}
            </p>
            <p className="mt-1 text-xs text-[#1c140c]/65">
              {formatGameDate(game.date)} · {game.timeEt ?? "Time TBD"} · {game.venue}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs leading-5 text-[#1c140c]/60">
        Snapshot {UNRIVALED_SNAPSHOT_DATE}. Official club page:{" "}
        <a className="underline underline-offset-2" href={club.officialPath}>{club.shortName}</a>.
      </p>
    </Shell>
  );
}
