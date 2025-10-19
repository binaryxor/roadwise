import { prisma } from "@/lib/prisma";

export async function isModuleLockedForUser(moduleId: string, userId: string): Promise<boolean> {
  const module = await prisma.module.findUnique({
    where: { id: moduleId },
    include: { quiz: true, projects: { where: { userId } } },
  });
  if (!module) return true;
  // First module in roadmap is unlocked by default
  const modules = await prisma.module.findMany({ where: { roadmapId: module.roadmapId }, orderBy: { weekNumber: "asc" } });
  const index = modules.findIndex((m) => m.id === moduleId);
  if (index === 0) return false;

  const prev = modules[index - 1];
  if (!prev) return false;
  if (prev.unlockCondition === "none") return false;
  if (prev.unlockCondition === "quiz") {
    const passed = await prisma.quizAttempt.findFirst({
      where: { quiz: { moduleId: prev.id }, userId, passed: true },
    });
    return !Boolean(passed);
  }
  if (prev.unlockCondition === "project") {
    const submission = await prisma.project.findFirst({
      where: { moduleId: prev.id, userId, NOT: { status: "rejected" } },
    });
    return !Boolean(submission);
  }
  return true;
}
