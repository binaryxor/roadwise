/* eslint-disable no-console */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Badges
  const badges = [
    { name: "First Project", description: "Submit your first project.", icon: "first-project", criteria: {} },
    { name: "Consistent Learner", description: "Maintain a 30-day streak.", icon: "consistent-learner", criteria: {} },
    { name: "Module Master", description: "Pass 5 quizzes with 90%+.", icon: "module-master", criteria: {} },
    { name: "Roadmap Finisher", description: "Complete a roadmap.", icon: "roadmap-finisher", criteria: {} },
    { name: "Mentor's Pick", description: "Mentor-picked standout work.", icon: "mentors-pick", criteria: {} },
  ];
  for (const b of badges) {
    await prisma.badge.upsert({ where: { name: b.name }, update: {}, create: b as any });
  }

  // Users
  const users = await Promise.all([
    prisma.user.upsert({ where: { email: "admin@example.com" }, update: {}, create: { email: "admin@example.com", name: "Admin", role: "admin" } }),
    prisma.user.upsert({ where: { email: "mentor1@example.com" }, update: {}, create: { email: "mentor1@example.com", name: "Mentor One", role: "mentor" } }),
    prisma.user.upsert({ where: { email: "mentor2@example.com" }, update: {}, create: { email: "mentor2@example.com", name: "Mentor Two", role: "mentor" } }),
    prisma.user.upsert({ where: { email: "learner1@example.com" }, update: {}, create: { email: "learner1@example.com", name: "Learner One" } }),
    prisma.user.upsert({ where: { email: "learner2@example.com" }, update: {}, create: { email: "learner2@example.com", name: "Learner Two" } }),
  ]);

  const ownerId = users[0].id;

  // Sample Roadmaps
  const sampleRoadmaps = [
    { title: "Web Dev Beginner 8-week", skill: "Web Development", goal: "Build a portfolio", timePerWeek: 5, learningStyle: "videos" },
    { title: "AI Crash 10-week", skill: "AI", goal: "Build a simple model", timePerWeek: 5, learningStyle: "articles" },
  ];

  for (const rm of sampleRoadmaps) {
    const roadmap = await prisma.roadmap.upsert({
      where: { title: rm.title },
      update: {},
      create: { ...rm, ownerId, status: "public" },
    });
    for (let i = 1; i <= (rm.title.includes("8") ? 8 : 10); i++) {
      const unlockCondition = i === 1 ? "none" : i % 2 === 0 ? "quiz" : "project";
      const mod = await prisma.module.create({
        data: {
          roadmapId: roadmap.id,
          title: `Week ${i} ${rm.skill} Basics`,
          weekNumber: i,
          objectives: ["Objective A", "Objective B"],
          resources: [
            { type: "article", title: "Article", url: "https://example.com" },
            { type: "video", title: "Video", url: "https://example.com" },
          ] as any,
          unlockCondition: unlockCondition as any,
          isLocked: i > 1,
        },
      });
      await prisma.resource.createMany({
        data: [
          { moduleId: mod.id, type: "article" as any, title: "Guide", url: "https://example.com" },
          { moduleId: mod.id, type: "video" as any, title: "Tutorial", url: "https://example.com" },
        ],
      });
      if (unlockCondition === "quiz") {
        await prisma.quiz.create({
          data: {
            moduleId: mod.id,
            questions: [
              { question: "Q1?", options: ["A", "B", "C"], correctIndex: 0 },
            ] as any,
            passScore: 1,
          },
        });
      }
    }
  }

  console.log("Seeded successfully");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
