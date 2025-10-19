import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { awardXp, updateStreak, maybeAwardBadge } from "@/lib/gamification";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const moduleId = params.id;
  const formData = await req.formData();
  const title = String(formData.get("title") || "Project Submission");
  const description = String(formData.get("description") || "");
  const repoUrl = formData.get("repoUrl") ? String(formData.get("repoUrl")) : undefined;
  // TODO: upload files to Supabase Storage; store JSON file list

  const project = await prisma.project.create({
    data: {
      moduleId,
      userId: session.user.id,
      title,
      description,
      repoUrl,
      files: {},
      status: "submitted",
    },
  });

  await awardXp(session.user.id, 50, "project_submission");
  await updateStreak(session.user.id);
  await maybeAwardBadge(session.user.id, "First Project");

  // Unlock next module after submission
  const currentModule = await prisma.module.findUnique({ where: { id: moduleId } });
  if (currentModule) {
    const next = await prisma.module.findFirst({
      where: { roadmapId: currentModule.roadmapId, weekNumber: currentModule.weekNumber + 1 },
    });
    if (next) {
      await prisma.module.update({ where: { id: next.id }, data: { isLocked: false } });
    } else {
      await awardXp(session.user.id, 1000, "roadmap_completed");
      await maybeAwardBadge(session.user.id, "Roadmap Finisher");
    }
  }

  return NextResponse.json({ project });
}
