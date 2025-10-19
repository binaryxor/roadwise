import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const me = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!me || (me.role !== "mentor" && me.role !== "admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const projects = await prisma.project.findMany({
    where: { status: { in: ["submitted", "reviewed"] } },
    include: { module: { include: { roadmap: true } }, user: true },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json({ projects });
}
