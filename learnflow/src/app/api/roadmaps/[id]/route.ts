import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  const roadmap = await prisma.roadmap.findUnique({
    where: { id },
    include: {
      modules: {
        include: { quiz: true, resourcesList: true },
        orderBy: { weekNumber: "asc" },
      },
      owner: { select: { id: true, name: true } },
    },
  });
  if (!roadmap) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ roadmap });
}
