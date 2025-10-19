import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  const roadmaps = await prisma.roadmap.findMany({
    where: userId ? { OR: [{ ownerId: userId }, { status: "public" }] } : { status: "public" },
    include: {
      modules: {
        select: { id: true, weekNumber: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ roadmaps });
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();

  const { title, skill, goal, timePerWeek, learningStyle, modules = [] } = body || {};
  if (!title || !skill || !goal || !timePerWeek || !learningStyle) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const roadmap = await prisma.$transaction(async (tx) => {
    const rm = await tx.roadmap.create({
      data: {
        title,
        skill,
        goal,
        timePerWeek: Number(timePerWeek),
        learningStyle,
        ownerId: session.user.id,
        status: "public",
      },
    });
    for (const m of modules) {
      const created = await tx.module.create({
        data: {
          roadmapId: rm.id,
          title: m.title,
          weekNumber: m.weekNumber,
          objectives: m.objectives,
          resources: m.resources,
          unlockCondition: m.unlockCondition ?? "none",
          isLocked: m.weekNumber > 1,
        },
      });
      if (m.quiz) {
        await tx.quiz.create({
          data: { moduleId: created.id, questions: m.quiz.questions, passScore: m.quiz.passScore },
        });
      }
    }
    return rm;
  });

  return NextResponse.json({ roadmap });
}
