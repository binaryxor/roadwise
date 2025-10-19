import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { GeneratedRoadmap, RoadmapInput } from "@/types/roadmap";

const InputSchema = z.object({
  skill: z.string().min(1),
  timePerWeek: z.number().int().min(1).max(40),
  goal: z.string().min(1),
  style: z.enum(["videos", "articles", "projects"]),
});

function mockRoadmap(input: RoadmapInput): GeneratedRoadmap {
  const weeks = input.skill.toLowerCase().includes("ai") ? 10 : 8;
  const modules = Array.from({ length: weeks }).map((_, i) => {
    const weekNumber = i + 1;
    const unlockCondition = weekNumber === 1 ? "none" : (i % 2 === 0 ? "quiz" : "project");
    return {
      title: `Week ${weekNumber}: ${input.skill} Fundamentals ${weekNumber}`,
      weekNumber,
      objectives: [
        `Understand ${input.skill} concept ${weekNumber}`,
        `Practice core skills for week ${weekNumber}`,
      ],
      resources: [
        { type: "article", title: `${input.skill} Guide ${weekNumber}`, url: "https://example.com" },
        { type: "video", title: `${input.skill} Video ${weekNumber}`, url: "https://example.com" },
        { type: "repo", title: `${input.skill} Repo ${weekNumber}`, url: "https://example.com" },
      ],
      quiz: {
        questions: [
          { question: `What is ${input.skill}?`, options: ["A", "B", "C", "D"], correctIndex: 0 },
        ],
        passScore: 1,
      },
      miniProject: { title: `Mini Project ${weekNumber}`, description: `Build a small ${input.skill} demo.` },
      unlockCondition,
    };
  });
  return {
    title: `${input.skill} ${weeks}-Week Roadmap`,
    skill: input.skill,
    goal: input.goal,
    timePerWeek: input.timePerWeek,
    learningStyle: input.style,
    modules,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = InputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }
    const input = parsed.data as RoadmapInput;
    // TODO: If AI_API_KEY exists, call provider; for now, mock
    const roadmap = mockRoadmap(input);
    return NextResponse.json({ roadmap });
  } catch (e) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
