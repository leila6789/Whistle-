"use client";

import { useMemo, useState } from "react";

import { CLUBS, SCHEDULE_2027, clubName, type ClubSlug } from "@/lib/unrivaled-data";
import { formatGameDate } from "@/lib/unrivaled";
import { cn } from "@/lib/utils";

export function UnrivaledSchedule() {
  const [club, setClub] = useState<ClubSlug | "all">("all");
  const games = useMemo(
    () => (club === "all" ? SCHEDULE_2027 : SCHEDULE_2027.filter((game) => game.first === club || game.second === club)),
    [club],
  );

  return (
    <div>
      <div className="mt-4 flex flex-wrap gap-2">
        <FilterChip active={club === "all"} onClick={() => setClub("all")}>
          All clubs
        </FilterChip>
        {CLUBS.map((item) => (
          <FilterChip key={item.slug} active={club === item.slug} onClick={() => setClub(item.slug)}>
            {item.shortName}
          </FilterChip>
        ))}
      </div>
      <ol className="paper mt-4 border border-[#1c140c]">
        {games.map((game) => (
          <li key={game.id} className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-[#1c140c]/15 px-4 py-3 last:border-b-0">
            <p className="font-display text-xs uppercase leading-tight tracking-wide text-[#1c140c]/70">
              {formatGameDate(game.date)}
              <span className="mt-1 block">{game.timeEt ?? "TBD"}</span>
            </p>
            <div>
              <p className="font-display text-2xl font-semibold uppercase leading-none tracking-wide">
                {clubName(game.first)}
                <span className="px-1.5 text-[0.65em] tracking-normal text-[#1c140c]/45"> vs </span>
                {clubName(game.second)}
              </p>
              <p className="mt-1 text-xs text-[#1c140c]/65">
                {game.venue} · {game.city}
                {game.note ? ` · ${game.note}` : ""}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "font-display border px-2.5 py-1 text-sm uppercase tracking-wide",
        active ? "border-[#1c140c] bg-[#1c140c] text-[#f4efe4]" : "border-[#1c140c]/40",
      )}
    >
      {children}
    </button>
  );
}
