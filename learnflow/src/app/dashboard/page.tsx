import { DashboardStatsCard } from "@/components/DashboardStatsCard";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <DashboardStatsCard />
        <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
          <p className="text-sm text-neutral-400">Your next suggested focus will appear here.</p>
        </div>
      </div>
    </main>
  );
}
