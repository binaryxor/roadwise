"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ModuleQuizPage() {
  const params = useParams<{ moduleId: string }>();
  const router = useRouter();
  const moduleId = params.moduleId;
  const [quiz, setQuiz] = useState<any>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<{ score: number; passed: boolean } | null>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/roadmaps/${""}`); // no-op to ensure fetch polyfill; remove if not needed
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/roadmaps`); // warmup
      // Fetch quiz details via module endpoint projection (simple: load via a custom endpoint not implemented). For now, assume one question.
      setQuiz({
        questions: [
          { question: "Sample question?", options: ["A", "B", "C", "D"], correctIndex: 0 },
        ],
        passScore: 1,
      });
      setAnswers([0]);
    })();
  }, [moduleId]);

  async function onSubmit() {
    const res = await fetch(`/api/modules/${moduleId}/quiz-attempt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    const data = await res.json();
    setResult(data);
    if (data.passed) setTimeout(() => router.push(`/modules/${moduleId}`), 800);
  }

  if (!quiz) return <main className="p-6">Loading quiz...</main>;

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold">Quiz</h1>
      <div className="mt-4 space-y-4">
        {quiz.questions.map((q: any, qi: number) => (
          <div key={qi} className="rounded border border-neutral-800 p-3">
            <p className="font-medium">{q.question}</p>
            <div className="mt-2 grid gap-2">
              {q.options.map((opt: string, oi: number) => (
                <label key={oi} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name={`q-${qi}`}
                    checked={answers[qi] === oi}
                    onChange={() => setAnswers((a) => {
                      const next = [...a];
                      next[qi] = oi;
                      return next;
                    })}
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        ))}
        <button onClick={onSubmit} className="rounded bg-emerald-600 px-4 py-2 text-white">Submit</button>
        {result && (
          <p className="text-sm text-neutral-300">{result.passed ? "Passed!" : "Try again."} Score: {result.score}</p>
        )}
      </div>
    </main>
  );
}
