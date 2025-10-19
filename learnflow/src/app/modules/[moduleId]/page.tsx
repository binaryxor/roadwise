import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ModulePage({ params }: { params: { moduleId: string } }) {
  const module = await prisma.module.findUnique({
    where: { id: params.moduleId },
    include: { quiz: true, roadmap: true },
  });
  if (!module) return <main className="p-6">Not found</main>;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <p className="text-sm text-neutral-400">{module.roadmap.title}</p>
      <h1 className="text-2xl font-semibold">Week {module.weekNumber}: {module.title}</h1>

      <div className="mt-6 space-y-4">
        {module.quiz && (
          <Link href={`/modules/${module.id}/quiz`} className="inline-block rounded bg-emerald-600 px-4 py-2 text-white">Take Quiz</Link>
        )}
        <Link href={`/modules/${module.id}/submit`} className="inline-block rounded border border-emerald-600 px-4 py-2 text-emerald-400">Submit Project</Link>
      </div>
    </main>
  );
}
