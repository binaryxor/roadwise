import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { awardXp, updateStreak, maybeAwardBadge } from "@/lib/gamification";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const moduleId = params.id;
  const body = await req.json();
  const { answers } = body || {};
  if (!Array.isArray(answers)) return NextResponse.json({ error: "Invalid answers" }, { status: 400 });

  const quiz = await prisma.quiz.findFirst({ where: { moduleId } });
  if (!quiz) return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
  const questions = quiz.questions as Array<{ correctIndex: number }>;
  let score = 0;
  for (let i = 0; i < Math.min(answers.length, questions.length); i++) {
    if (answers[i] === questions[i].correctIndex) score++;
  }
  const passed = score >= quiz.passScore;

  await prisma.quizAttempt.create({
    data: { quizId: quiz.id, userId: session.user.id, score, passed },
  });

  if (passed) {
    await awardXp(session.user.id, 100, "module_checkpoint_quiz");
    await updateStreak(session.user.id);
    // Unlock next module or finish roadmap bonus
    const currentModule = await prisma.module.findUnique({ where: { id: moduleId } });
    if (currentModule) {
      const next = await prisma.module.findFirst({
        where: { roadmapId: currentModule.roadmapId, weekNumber: currentModule.weekNumber + 1 },
      });
      if (next) {
        await prisma.module.update({ where: { id: next.id }, data: { isLocked: false } });
      } else {
        // Completed roadmap
        await awardXp(session.user.id, 1000, "roadmap_completed");
        await maybeAwardBadge(session.user.id, "Roadmap Finisher");
      }
    }
  }

  return NextResponse.json({ score, passed });
}
