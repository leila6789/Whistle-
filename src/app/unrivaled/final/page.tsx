import type { Metadata } from "next";
import Link from "next/link";

import { Shell } from "@/components/shell";
import { UnrivaledCourt } from "@/components/unrivaled-court";
import { CHAMPIONSHIP_2026, UNRIVALED_SOURCES } from "@/lib/unrivaled-data";

export const metadata: Metadata = {
  title: "2026 Unrivaled championship — Whistle",
};

const MOMENTS = [
  {
    title: "Tied after one",
    body: "The official recap says Plum scored 13 of Phantom’s first 17 points and they led 17–12. Ogunbowale and Smith then sparked a 10–3 Mist run. The quarter ended 24–24.",
  },
  {
    title: "Tied at half",
    body: "Neither club led by more than three in the second. Natasha Cloud hit a buzzer-beating 3. Halftime was 48–48. Plum had 22 first-half points.",
  },
  {
    title: "Mist take the third",
    body: "Stewart scored 12 straight during a 12–2 Mist run. Phantom answered with a 9–2 run and cut it to three. Mist shot 66% in the quarter and led 68–62.",
  },
  {
    title: "Winning score: 79",
    body: "After three quarters the leading score was 68. Add 11. First club to 79 wins, and the clock is off. Mist opened the fourth on a 6–0 run. Phantom cut it to four. Stewart sealed the title with a free throw. Final: 80–74.",
  },
];

export default function UnrivaledFinalPage() {
  return (
    <Shell>
      <p className="font-display mt-5 text-sm uppercase tracking-[0.16em]">
        <Link href="/unrivaled" className="underline-offset-2 hover:underline">Unrivaled</Link>
        {" · "}championship
      </p>
      <h1 className="font-display mt-1 text-5xl font-semibold uppercase leading-none">
        Mist 80, Phantom 74
      </h1>
      <p className="mt-3 max-w-xl text-[16px] leading-6">
        March 4, 2026, Sephora Arena. A real final, walked through in plain English from the league recap and box score. This is not a live game, and it is not a made-up play-by-play.
      </p>

      <div className="board mt-5 px-4 py-3">
        <p className="font-display text-sm uppercase tracking-[0.16em] text-[#e25b1a]">Final · not live</p>
        <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-end gap-3">
          <div>
            <p className="font-display text-sm uppercase tracking-[0.14em] text-[#f4efe4]">Mist</p>
            <p className="font-display text-6xl font-semibold leading-none tabular-nums text-[#f4efe4]">80</p>
            <p className="mt-1 text-xs text-[#f4efe4]/60">10-4 regular season</p>
          </div>
          <span className="pb-1 font-display text-3xl text-[#f4efe4]/40">–</span>
          <div className="text-right">
            <p className="font-display text-sm uppercase tracking-[0.14em] text-[#f4efe4]">Phantom</p>
            <p className="font-display text-6xl font-semibold leading-none tabular-nums text-[#f4efe4]">74</p>
            <p className="mt-1 text-xs text-[#f4efe4]/60">11-3 regular season</p>
          </div>
        </div>
      </div>

      <div className="paper mt-4 overflow-x-auto border border-[#1c140c]">
        <table className="w-full text-center text-sm">
          <thead className="font-display text-xs uppercase">
            <tr className="border-b border-[#1c140c]">
              <th className="px-3 py-2 text-left"> </th>
              {CHAMPIONSHIP_2026.periods.map((period) => (
                <th key={period.label} className="px-2 py-2">{period.label}</th>
              ))}
              <th className="px-3 py-2">T</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#1c140c]/15">
              <td className="px-3 py-2 text-left font-display uppercase">Mist</td>
              {CHAMPIONSHIP_2026.periods.map((period) => (
                <td key={period.label} className="px-2 py-2 tabular-nums">{period.mist}</td>
              ))}
              <td className="px-3 py-2 tabular-nums">80</td>
            </tr>
            <tr>
              <td className="px-3 py-2 text-left font-display uppercase">Phantom</td>
              {CHAMPIONSHIP_2026.periods.map((period) => (
                <td key={period.label} className="px-2 py-2 tabular-nums">{period.phantom}</td>
              ))}
              <td className="px-3 py-2 tabular-nums">74</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row">
        <UnrivaledCourt />
        <div>
          <p className="font-display text-sm uppercase tracking-wide">Why the last quarter looks short</p>
          <p className="mt-2 text-[16px] leading-6">
            Mist scored 12 in the fourth, Phantom 12. The game ended because someone reached the winning score, not because a clock hit zero. The box score lists Stewart’s game-winner as a two-point free throw.
          </p>
          <p className="mt-3 text-sm leading-6">
            Championship MVP: {CHAMPIONSHIP_2026.mvp}. Plum scored 40 for Phantom, an Unrivaled playoff record.
          </p>
        </div>
      </div>

      <ol className="paper mt-6 border border-[#1c140c]">
        {MOMENTS.map((moment) => (
          <li key={moment.title} className="border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0">
            <p className="font-display text-xl uppercase leading-none">{moment.title}</p>
            <p className="mt-1 text-sm leading-6">{moment.body}</p>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-xs leading-5 text-[#1c140c]/60">
        Sources:{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.championship}>official championship recap</a>
        {" "}and the game box score on the same site. Quarter points: Mist 24-19-25-12, Phantom 24-19-19-12.
      </p>
    </Shell>
  );
}
