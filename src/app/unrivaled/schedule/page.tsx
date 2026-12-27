import type { Metadata } from "next";
import Link from "next/link";

import { Shell } from "@/components/shell";
import { UnrivaledSchedule } from "@/components/unrivaled-schedule";
import { UNRIVALED_SNAPSHOT_DATE, UNRIVALED_SOURCES } from "@/lib/unrivaled-data";

export const metadata: Metadata = {
  title: "Unrivaled schedule — Whistle",
};

export default function UnrivaledSchedulePage() {
  return (
    <Shell>
      <p className="font-display mt-5 text-sm uppercase tracking-[0.16em]">
        <Link href="/unrivaled" className="underline-offset-2 hover:underline">Unrivaled</Link>
        {" · "}schedule
      </p>
      <h1 className="font-display mt-1 text-5xl font-semibold uppercase leading-none">Season 3</h1>
      <p className="mt-3 max-w-xl text-sm leading-6">
        56 regular-season games, January 8 to March 5, 2027. The league lists clubs without calling one of them the home side. March 5 times are still flex. The 1-on-1 tournament is February 18–20; the bracket is not out. Playoff dates are not announced.
      </p>
      <p className="mt-2 text-xs text-[#1c140c]/60">Saved snapshot · {UNRIVALED_SNAPSHOT_DATE}</p>
      <UnrivaledSchedule />
      <p className="mt-4 text-xs leading-5 text-[#1c140c]/60">
        Source:{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.schedule}>official 2027 schedule</a>
        {" "}and{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.scheduleNews}>November 6, 2026 matchup release</a>.
      </p>
    </Shell>
  );
}
