import { fetchUnrivaledLive } from "@/lib/unrivaled";

export async function GET() {
  const live = await fetchUnrivaledLive();
  return Response.json(live, {
    headers: { "Cache-Control": "no-store" },
  });
}
