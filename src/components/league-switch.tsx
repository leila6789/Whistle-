import Link from "next/link";

import { cn } from "@/lib/utils";

export function LeagueSwitch({ current }: { current: "nba" | "unrivaled" }) {
  return (
    <div className="mt-4 flex gap-4 font-display text-sm uppercase tracking-wide">
      <Link
        href="/"
        aria-current={current === "nba" ? "page" : undefined}
        className={cn("border-b-2 pb-0.5", current === "nba" ? "border-[#1c140c]" : "border-transparent text-[#1c140c]/55")}
      >
        NBA
      </Link>
      <Link
        href="/unrivaled"
        aria-current={current === "unrivaled" ? "page" : undefined}
        className={cn(
          "border-b-2 pb-0.5",
          current === "unrivaled" ? "border-[#1c140c]" : "border-transparent text-[#1c140c]/55",
        )}
      >
        Unrivaled
      </Link>
    </div>
  );
}
