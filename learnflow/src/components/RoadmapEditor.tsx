"use client";
import { useState } from "react";

export function RoadmapEditor({ onSave }: { onSave: (data: any) => Promise<void> }) {
  const [title, setTitle] = useState("");
  const [skill, setSkill] = useState("");
  const [goal, setGoal] = useState("");
  const [timePerWeek, setTimePerWeek] = useState(5);
  const [learningStyle, setLearningStyle] = useState("videos");
  const [modules, setModules] = useState<any[]>([]);

  function addModule() {
    setModules((m) => [...m, { title: "New Module", weekNumber: m.length + 1, objectives: [], resources: [], unlockCondition: "none" }]);
  }

  async function save() {
    await onSave({ title, skill, goal, timePerWeek, learningStyle, modules });
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-2 md:grid-cols-2">
        <input className="rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Skill" value={skill} onChange={(e) => setSkill(e.target.value)} />
        <input className="rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Goal" value={goal} onChange={(e) => setGoal(e.target.value)} />
        <input type="number" className="rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Hours/week" value={timePerWeek} onChange={(e) => setTimePerWeek(Number(e.target.value))} />
        <select className="rounded border border-neutral-800 bg-neutral-900 p-2" value={learningStyle} onChange={(e) => setLearningStyle(e.target.value)}>
          <option value="videos">Videos</option>
          <option value="articles">Articles</option>
          <option value="projects">Projects</option>
        </select>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="font-medium">Modules</h4>
          <button onClick={addModule} className="rounded bg-neutral-800 px-3 py-1 text-sm">Add</button>
        </div>
        {modules.map((m, i) => (
          <div key={i} className="rounded border border-neutral-800 p-3">
            <div className="grid gap-2 md:grid-cols-2">
              <input className="rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Title" value={m.title} onChange={(e) => setModules((mods) => mods.map((mm, idx) => idx === i ? { ...mm, title: e.target.value } : mm))} />
              <input type="number" className="rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Week" value={m.weekNumber} onChange={(e) => setModules((mods) => mods.map((mm, idx) => idx === i ? { ...mm, weekNumber: Number(e.target.value) } : mm))} />
              <select className="rounded border border-neutral-800 bg-neutral-900 p-2" value={m.unlockCondition} onChange={(e) => setModules((mods) => mods.map((mm, idx) => idx === i ? { ...mm, unlockCondition: e.target.value } : mm))}>
                <option value="none">None</option>
                <option value="quiz">Quiz</option>
                <option value="project">Project</option>
              </select>
            </div>
          </div>
        ))}
      </div>
      <button onClick={save} className="rounded bg-emerald-600 px-4 py-2 text-white">Save Roadmap</button>
    </div>
  );
}
