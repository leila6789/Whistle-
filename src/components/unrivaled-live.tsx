"use client";

import { useEffect, useState } from "react";

import { formatGameDate, snapshotLive, type UnrivaledLive } from "@/lib/unrivaled";
import { clubName } from "@/lib/unrivaled-data";

export function UnrivaledLiveBoard() {
  const [live, setLive] = useState<UnrivaledLive>(snapshotLive);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/unrivaled", { cache: "no-store" })
      .then(async (response) => {
        const data = (await response.json()) as UnrivaledLive;
        if (!cancelled && response.ok) setLive(data);
        if (!cancelled && !response.ok) setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="paper mt-5 border border-[#1c140c]">
      <div className="border-b border-[#1c140c] px-4 py-3">
        <p className="font-display text-xs uppercase tracking-[0.14em] text-[#9a3412]">
          {live.source === "thesportsdb" ? "Community feed" : "Saved snapshot"}
        </p>
        <p className="mt-1 text-sm leading-5">{live.note}</p>
        {failed ? <p className="mt-1 text-sm">The live check failed. The snapshot is still here.</p> : null}
      </div>
      {live.next ? (
        <div className="border-b border-[#1c140c]/15 px-4 py-3">
          <p className="font-display text-xs uppercase tracking-wide text-[#1c140c]/60">Next tip</p>
          <p className="font-display mt-1 text-2xl font-semibold uppercase leading-none">
            {clubName(live.next.first)} vs {clubName(live.next.second)}
          </p>
          <p className="mt-1 text-sm">
            {formatGameDate(live.next.dateEt)} · {live.next.timeEt}
            {live.next.venue ? ` · ${live.next.venue}` : ""}
          </p>
        </div>
      ) : null}
      {live.last ? (
        <div className="px-4 py-3">
          <p className="font-display text-xs uppercase tracking-wide text-[#1c140c]/60">Last final on the feed</p>
          <p className="font-display mt-1 text-2xl font-semibold uppercase leading-none">
            {clubName(live.last.first)} {live.last.firstScore ?? "—"}
            <span className="px-1.5 text-[0.7em] text-[#1c140c]/40">–</span>
            {live.last.secondScore ?? "—"} {clubName(live.last.second)}
          </p>
          <p className="mt-1 text-sm">
            {formatGameDate(live.last.dateEt)}
            {live.last.venue ? ` · ${live.last.venue}` : ""}
          </p>
        </div>
      ) : null}
    </div>
  );
}
