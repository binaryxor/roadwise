import { prisma } from "@/lib/prisma";

export default async function LeaderboardPage() {
  const users = await prisma.user.findMany({ orderBy: { xp: "desc" }, take: 20 });
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">Leaderboard</h1>
      <ol className="mt-6 space-y-2">
        {users.map((u, i) => (
          <li key={u.id} className="flex items-center justify-between rounded border border-neutral-800 bg-neutral-900 p-3">
            <span>{i + 1}. {u.name || "User"}</span>
            <span className="text-sm text-neutral-400">{u.xp} XP</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
