import { NextRequest, NextResponse } from "next/server";
import { awardXp } from "@/lib/gamification";

export async function POST(req: NextRequest) {
  const { userId, amount, reason } = await req.json();
  if (!userId || !amount) return NextResponse.json({ error: "Missing" }, { status: 400 });
  // TODO: protect with admin secret or role in session
  await awardXp(userId, Number(amount), reason || "manual");
  return NextResponse.json({ ok: true });
}
