import type { Metadata } from "next";
import Link from "next/link";

import { Shell } from "@/components/shell";
import {
  HISTORY,
  LEADERS_2026,
  STANDINGS_2026,
  UNRIVALED_SNAPSHOT_DATE,
  UNRIVALED_SOURCES,
  clubBySlug,
} from "@/lib/unrivaled-data";

export const metadata: Metadata = {
  title: "Unrivaled standings — Whistle",
};

export default function UnrivaledStandingsPage() {
  return (
    <Shell>
      <p className="font-display mt-5 text-sm uppercase tracking-[0.16em]">
        <Link href="/unrivaled" className="underline-offset-2 hover:underline">Unrivaled</Link>
        {" · "}2026
      </p>
      <h1 className="font-display mt-1 text-5xl font-semibold uppercase leading-none">Last season</h1>
      <p className="mt-3 max-w-xl text-sm leading-6">
        Season 3 has not tipped, so these are the finished 2026 regular-season standings and leaders. Saved {UNRIVALED_SNAPSHOT_DATE}.
      </p>

      <ol className="paper mt-5 border border-[#1c140c]">
        {STANDINGS_2026.map((row, index) => {
          const club = clubBySlug(row.slug);
          return (
            <li key={row.slug} className="border-b border-[#1c140c]/15 last:border-b-0">
              <Link href={`/unrivaled/clubs/${row.slug}`} className="flex items-baseline justify-between gap-3 px-4 py-3">
                <div>
                  <p className="font-display text-2xl font-semibold uppercase leading-none">
                    {index + 1} {club?.shortName}
                  </p>
                  <p className="mt-1 text-xs text-[#1c140c]/65">
                    {row.pct} · {row.diff > 0 ? `+${row.diff}` : row.diff} · {row.note}
                  </p>
                </div>
                <p className="font-display text-2xl font-semibold tabular-nums leading-none">
                  {row.wins}–{row.losses}
                </p>
              </Link>
            </li>
          );
        })}
      </ol>

      <LeaderBlock title="Points per game" rows={LEADERS_2026.points} />
      <LeaderBlock title="Rebounds per game" rows={LEADERS_2026.rebounds} />
      <LeaderBlock title="Assists per game" rows={LEADERS_2026.assists} />

      <h2 className="font-display mt-8 text-2xl font-semibold uppercase">Awards</h2>
      <ul className="paper mt-3 border border-[#1c140c]">
        {HISTORY.awards.map((row) => (
          <li key={row.award} className="border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0">
            <p className="font-display text-lg uppercase">{row.award}</p>
            <p className="mt-1 text-sm">2025: {row.y2025}</p>
            <p className="text-sm">2026: {row.y2026}</p>
          </li>
        ))}
      </ul>

      <h2 className="font-display mt-8 text-2xl font-semibold uppercase">Marks to beat</h2>
      <ul className="paper mt-3 border border-[#1c140c]">
        {HISTORY.marks.map((row) => (
          <li key={row.mark} className="border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0">
            <p className="font-display text-lg uppercase">{row.mark}</p>
            <p className="mt-1 text-sm">{row.who}</p>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs leading-5 text-[#1c140c]/60">
        Sources:{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.standings}>standings</a>
        {", "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.stats}>2026 leaders</a>
        {", "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.records}>records</a>.
        Leaders must have played at least five games.
      </p>
    </Shell>
  );
}

function LeaderBlock({
  title,
  rows,
}: {
  title: string;
  rows: { name: string; club: string; value: string }[];
}) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl font-semibold uppercase">{title}</h2>
      <ol className="paper mt-3 border border-[#1c140c]">
        {rows.map((row, index) => (
          <li key={row.name} className="flex items-baseline justify-between border-b border-[#1c140c]/15 px-4 py-2.5 last:border-b-0">
            <span>
              <span className="font-display mr-2 text-sm text-[#1c140c]/50">{index + 1}</span>
              {row.name}
              <span className="text-sm text-[#1c140c]/55"> · {row.club}</span>
            </span>
            <span className="font-display text-xl tabular-nums">{row.value}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
