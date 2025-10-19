import { prisma } from "@/lib/prisma";

export default async function ProjectViewPage({ params }: { params: { projectId: string } }) {
  const project = await prisma.project.findUnique({
    where: { id: params.projectId },
    include: { user: true, module: { include: { roadmap: true } } },
  });
  if (!project) return <main className="p-6">Not found</main>;
  return (
    <main className="mx-auto max-w-3xl p-6">
      <p className="text-sm text-neutral-400">{project.module.roadmap.title} • Week {project.module.weekNumber}</p>
      <h1 className="text-2xl font-semibold">{project.title}</h1>
      <p className="mt-2 whitespace-pre-wrap text-neutral-300">{project.description}</p>
      {project.repoUrl && (
        <p className="mt-2 text-sm"><a className="text-emerald-400" href={project.repoUrl} target="_blank">Repository</a></p>
      )}
      <div className="mt-4 text-sm text-neutral-400">Status: {project.status}</div>
    </main>
  );
}
