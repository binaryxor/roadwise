import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-3xl font-semibold">LearnFlow</h1>
      <p className="mt-2 text-neutral-300">Structured roadmaps, gamification, and community feedback to accelerate your learning.</p>

      <div className="mt-6 flex gap-3">
        <Link href="/api/auth/signin" className="rounded bg-emerald-600 px-4 py-2 text-white">Sign In</Link>
        <Link href="/create-roadmap" className="rounded border border-emerald-600 px-4 py-2 text-emerald-400">Try Demo</Link>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded border border-neutral-800 p-4">
          <h3 className="font-medium">Structured Roadmaps</h3>
          <p className="text-sm text-neutral-400">Weekly modules with objectives, curated resources, quizzes, and mini-projects.</p>
        </div>
        <div className="rounded border border-neutral-800 p-4">
          <h3 className="font-medium">Gamification</h3>
          <p className="text-sm text-neutral-400">Earn XP, levels, badges, and maintain streaks. Climb the leaderboard.</p>
        </div>
      </div>
    </main>
  );
}
