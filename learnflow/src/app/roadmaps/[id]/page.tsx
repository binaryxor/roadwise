import { prisma } from "@/lib/prisma";
import { RoadmapViewer } from "@/components/RoadmapViewer";

export default async function RoadmapPage({ params }: { params: { id: string } }) {
  const roadmap = await prisma.roadmap.findUnique({
    where: { id: params.id },
    include: { modules: { orderBy: { weekNumber: "asc" } } },
  });
  if (!roadmap) return <main className="p-6">Not found</main>;
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold">{roadmap.title}</h1>
      <p className="text-sm text-neutral-400">{roadmap.skill} • {roadmap.goal}</p>
      <div className="mt-6">
        <RoadmapViewer roadmapId={roadmap.id} modules={roadmap.modules as any} />
      </div>
    </main>
  );
}
