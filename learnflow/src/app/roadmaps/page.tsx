import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function RoadmapsListPage() {
  const roadmaps = await prisma.roadmap.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold">Roadmaps</h1>
      <div className="mt-6 space-y-3">
        {roadmaps.map((r) => (
          <Link key={r.id} href={`/roadmaps/${r.id}`} className="block rounded border border-neutral-800 bg-neutral-900 p-4">
            <h3 className="text-lg font-medium">{r.title}</h3>
            <p className="text-sm text-neutral-400">{r.skill} • {r.goal}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
