import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import sanitizeHtml from "sanitize-html";

const RATE_LIMIT_MS = 10_000; // 10s simple throttle

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { entityType, entityId, content, parentId } = await req.json();
  if (!entityType || !entityId || !content) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const key = `${session.user.id}:comment:last`;
  // naive in-DB throttle
  const last = await prisma.activityLog.findFirst({ where: { userId: session.user.id, action: key }, orderBy: { createdAt: "desc" } });
  if (last && Date.now() - new Date(last.createdAt).getTime() < RATE_LIMIT_MS) {
    return NextResponse.json({ error: "Rate limited" }, { status: 429 });
  }

  const safe = sanitizeHtml(content, { allowedTags: [], allowedAttributes: {} });
  const comment = await prisma.comment.create({
    data: {
      entityType,
      entityId,
      userId: session.user.id,
      content: safe,
      parentId: parentId || null,
    },
  });
  await prisma.activityLog.create({ data: { userId: session.user.id, action: key, meta: {} as any } });
  return NextResponse.json({ comment });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const entityType = searchParams.get("entityType");
  const entityId = searchParams.get("entityId");
  if (!entityType || !entityId) return NextResponse.json({ error: "Missing params" }, { status: 400 });
  const page = Number(searchParams.get("page") || 1);
  const pageSize = 20;
  const comments = await prisma.comment.findMany({
    where: { entityType: entityType as any, entityId },
    orderBy: { createdAt: "asc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: { user: { select: { id: true, name: true, role: true } } },
  });
  return NextResponse.json({ comments });
}
