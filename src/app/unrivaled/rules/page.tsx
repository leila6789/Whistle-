import type { Metadata } from "next";
import Link from "next/link";

import { Shell } from "@/components/shell";
import { UnrivaledCourt } from "@/components/unrivaled-court";
import { UNRIVALED_SOURCES } from "@/lib/unrivaled-data";

export const metadata: Metadata = {
  title: "Unrivaled rules — Whistle",
};

const RULES = [
  {
    name: "Three on three",
    text: "Each club dresses six players. Three are on the floor. It is still a full-court game, with a basket at each end, closer to pickup than to Olympic 3x3.",
  },
  {
    name: "The court",
    text: "The league’s own about page calls it a compressed full court, 70 feet by 50 feet. AP and ESPN reported 72 feet by 49.2 feet. Either way, it is shorter than a WNBA court, which is 94 by 50.",
  },
  {
    name: "Seven-minute quarters",
    text: "The first three quarters are seven minutes. The game clock stops on made baskets only in the last 30 seconds of a period, not the last minute.",
  },
  {
    name: "Winning score",
    text: "The fourth quarter has no game clock. Add 11 to the leading score after three quarters. First club to that number wins. There is no overtime. If it is 50–48, the winning score is 61.",
  },
  {
    name: "18-second shot clock",
    text: "The offense has 18 seconds to shoot, shorter than the NBA’s 24. The shot clock stays on in the untimed fourth.",
  },
  {
    name: "One free throw",
    text: "A shooting foul is one free throw. Missed two-point try: that make is worth 2. Missed three: worth 3. And-one: the basket counts, and the extra free throw is worth 1.",
  },
  {
    name: "Foul out at six",
    text: "A player fouls out on the sixth personal foul, same number as the NBA. If a club is down to three available players, that last player stays in, and each extra foul is also a technical.",
  },
  {
    name: "Alternating possession",
    text: "The game still starts with a jump ball. After that, jump-ball situations go to the alternating possession arrow.",
  },
];

export default function UnrivaledRulesPage() {
  return (
    <Shell>
      <p className="font-display mt-5 text-sm uppercase tracking-[0.16em]">
        <Link href="/unrivaled" className="underline-offset-2 hover:underline">Unrivaled</Link>
        {" · "}rules
      </p>
      <h1 className="font-display mt-1 text-5xl font-semibold uppercase leading-none tracking-wide">
        How a game works
      </h1>
      <p className="mt-3 max-w-xl text-[16px] leading-6">
        Same sport as the NBA, different clock and a different way to finish. These are the differences that trip people up.
      </p>
      <div className="mt-5">
        <UnrivaledCourt />
      </div>
      <ul className="paper mt-6 border border-[#1c140c]">
        {RULES.map((rule) => (
          <li key={rule.name} className="border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0">
            <p className="font-display text-xl uppercase leading-none">{rule.name}</p>
            <p className="mt-1 text-sm leading-6">{rule.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-5 text-[#1c140c]/60">
        Sources:{" "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.espnRules}>ESPN, Jan 15, 2025</a>
        {"; "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.apRules}>AP, Jan 16, 2025</a>
        {"; "}
        <a className="underline underline-offset-2" href={UNRIVALED_SOURCES.about}>Unrivaled about page</a>
        . Unrivaled has not posted a different 2027 rule set. Whistle is not affiliated with the league.
      </p>
    </Shell>
  );
}
