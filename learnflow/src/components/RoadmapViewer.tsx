import Link from "next/link";

type Module = {
  id: string;
  title: string;
  weekNumber: number;
  isLocked: boolean;
  unlockCondition: "none" | "quiz" | "project";
};

export function RoadmapViewer({
  modules,
  roadmapId,
}: {
  modules: Module[];
  roadmapId: string;
}) {
  return (
    <div className="space-y-3">
      {modules
        .sort((a, b) => a.weekNumber - b.weekNumber)
        .map((m) => (
          <div key={m.id} className="flex items-center justify-between rounded border border-neutral-800 bg-neutral-900 p-3">
            <div>
              <p className="text-sm text-neutral-400">Week {m.weekNumber}</p>
              <h3 className="text-lg font-medium">{m.title}</h3>
              {m.isLocked && (
                <p className="text-xs text-amber-400">Locked — requires {m.unlockCondition}</p>
              )}
            </div>
            <div>
              <Link
                href={`/modules/${m.id}`}
                className={`rounded px-3 py-1 text-sm ${m.isLocked ? "pointer-events-none cursor-not-allowed bg-neutral-800 text-neutral-500" : "bg-emerald-600 text-white"}`}
              >
                {m.isLocked ? "Locked" : "Open"}
              </Link>
            </div>
          </div>
        ))}
    </div>
  );
}
