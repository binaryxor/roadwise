"use client";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function DashboardStatsCard() {
  const { data } = useSWR("/api/user/stats", fetcher);
  const xp = data?.xp ?? 0;
  const level = data?.level ?? 1;
  const streak = data?.currentStreak ?? 0;
  const badges = (data?.badges as Array<{ id: string; name: string }>) ?? [];
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">Your Progress</h3>
          <p className="text-sm text-neutral-400">Level {level} • {xp} XP • Streak {streak}d</p>
        </div>
      </div>
      <div className="mt-4">
        <div className="h-2 w-full overflow-hidden rounded bg-neutral-800">
          <div className="h-full bg-emerald-500" style={{ width: `${Math.min((xp % 1000) / 10, 100)}%` }} />
        </div>
        <p className="mt-2 text-xs text-neutral-400">{xp % 1000} / 1000 XP to next level</p>
      </div>
      <div className="mt-4 text-sm">
        <p className="font-medium">Badges</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {badges.length === 0 ? (
            <span className="text-neutral-400">No badges yet</span>
          ) : (
            badges.map((b) => (
              <span key={b.id} className="rounded bg-neutral-800 px-2 py-1 text-xs">{b.name}</span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
