"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateRoadmapPage() {
  const [skill, setSkill] = useState("Web Development");
  const [goal, setGoal] = useState("Build a portfolio website");
  const [timePerWeek, setTimePerWeek] = useState(5);
  const [style, setStyle] = useState<"videos" | "articles" | "projects">("videos");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onGenerate() {
    setLoading(true);
    const res = await fetch("/api/ai/generate-roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skill, timePerWeek, goal, style }),
    });
    const data = await res.json();
    const roadmap = data.roadmap;

    // create roadmap in DB
    const create = await fetch("/api/roadmaps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: roadmap.title,
        skill: roadmap.skill,
        goal: roadmap.goal,
        timePerWeek: roadmap.timePerWeek,
        learningStyle: roadmap.learningStyle,
        modules: roadmap.modules.map((m: any) => ({
          title: m.title,
          weekNumber: m.weekNumber,
          objectives: m.objectives,
          resources: m.resources,
          unlockCondition: m.unlockCondition,
          quiz: m.quiz,
        })),
      }),
    });
    const created = await create.json();
    setLoading(false);
    if (created?.roadmap?.id) router.push(`/roadmaps/${created.roadmap.id}`);
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold">Create a Roadmap</h1>
      <div className="mt-4 space-y-3">
        <input className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" value={skill} onChange={(e) => setSkill(e.target.value)} placeholder="Skill" />
        <input className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Goal" />
        <input type="number" min={1} max={40} className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" value={timePerWeek} onChange={(e) => setTimePerWeek(Number(e.target.value))} placeholder="Hours per week" />
        <select className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" value={style} onChange={(e) => setStyle(e.target.value as any)}>
          <option value="videos">Videos</option>
          <option value="articles">Articles</option>
          <option value="projects">Projects</option>
        </select>
        <button onClick={onGenerate} disabled={loading} className="rounded bg-emerald-600 px-4 py-2 text-white disabled:opacity-50">
          {loading ? "Generating..." : "Generate Roadmap"}
        </button>
      </div>
    </main>
  );
}
