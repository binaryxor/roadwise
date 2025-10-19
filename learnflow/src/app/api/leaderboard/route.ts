import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const skill = searchParams.get("skill") || undefined;
  const take = Number(searchParams.get("take") || 20);

  const users = await prisma.user.findMany({
    where: {},
    orderBy: [{ xp: "desc" }, { createdAt: "desc" }],
    take,
    select: { id: true, name: true, avatarUrl: true, xp: true, level: true },
  });

  return NextResponse.json({ users, skill });
}
