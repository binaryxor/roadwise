import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { awardXp, maybeAwardBadge } from "@/lib/gamification";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user || (user.role !== "mentor" && user.role !== "admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { status, feedback, xp = 0 } = await req.json();
  if (!status || !["approved", "rejected", "reviewed"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const project = await prisma.project.update({
    where: { id: params.id },
    data: { status, mentorFeedback: feedback ?? {}, xpAwarded: xp },
  });

  if (status === "approved") {
    await awardXp(project.userId, 100, "project_approved");
    await maybeAwardBadge(project.userId, "Mentor's Pick");
  }

  return NextResponse.json({ project });
}
