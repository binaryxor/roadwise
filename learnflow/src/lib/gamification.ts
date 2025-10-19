import { prisma } from "@/lib/prisma";
import { addDays, isSameDay } from "date-fns";

export const LEVEL_XP = 1000; // configurable

export function computeLevel(xp: number): number {
  return Math.floor(xp / LEVEL_XP) + 1;
}

export async function awardXp(userId: string, amount: number, reason: string) {
  const user = await prisma.user.update({
    where: { id: userId },
    data: { xp: { increment: amount } },
  });
  const level = computeLevel(user.xp);
  if (level !== user.level) {
    await prisma.user.update({ where: { id: userId }, data: { level } });
  }
  await prisma.activityLog.create({
    data: { userId, action: "award_xp", meta: { amount, reason } as any },
  });
}

export async function updateStreak(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return;
  const today = new Date();
  if (user.streakLastActive && isSameDay(user.streakLastActive, today)) return;
  let newStreak = 1;
  if (user.streakLastActive && isSameDay(addDays(user.streakLastActive, 1), today)) {
    newStreak = user.currentStreak + 1;
  }
  await prisma.user.update({
    where: { id: userId },
    data: { currentStreak: newStreak, streakLastActive: today },
  });
  // Daily +10 XP
  await awardXp(userId, 10, "daily_streak");
  // 7-day bonus
  if (newStreak % 7 === 0) {
    await awardXp(userId, 200, "streak_bonus_7");
  }
}

export async function maybeAwardBadge(userId: string, badgeName: string) {
  const badge = await prisma.badge.findUnique({ where: { name: badgeName } });
  if (!badge) return;
  const existing = await prisma.userBadge.findFirst({ where: { userId, badgeId: badge.id } });
  if (!existing) {
    await prisma.userBadge.create({ data: { userId, badgeId: badge.id } });
  }
}
