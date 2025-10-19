"use client";
import { useState } from "react";

export function QuizComponent({ moduleId, quiz }: { moduleId: string; quiz: { questions: Array<{ question: string; options: string[] }>; passScore: number } }) {
  const [answers, setAnswers] = useState<number[]>(Array(quiz.questions.length).fill(-1));
  const [result, setResult] = useState<{ score: number; passed: boolean } | null>(null);

  async function onSubmit() {
    const res = await fetch(`/api/modules/${moduleId}/quiz-attempt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    const data = await res.json();
    setResult(data);
  }

  return (
    <div className="space-y-3">
      {quiz.questions.map((q, qi) => (
        <div key={qi} className="rounded border border-neutral-800 p-3">
          <p className="font-medium">{q.question}</p>
          <div className="mt-2 grid gap-2">
            {q.options.map((opt, oi) => (
              <label key={oi} className="flex cursor-pointer items-center gap-2 text-sm">
                <input type="radio" name={`q-${qi}`} checked={answers[qi] === oi} onChange={() => setAnswers((a) => { const next = [...a]; next[qi] = oi; return next; })} />
                {opt}
              </label>
            ))}
          </div>
        </div>
      ))}
      <button onClick={onSubmit} className="rounded bg-emerald-600 px-3 py-2 text-white">Submit Quiz</button>
      {result && (
        <p className={`text-sm ${result.passed ? "text-emerald-400" : "text-amber-400"}`}>{result.passed ? "Passed!" : "Try again."} Score: {result.score}</p>
      )}
    </div>
  );
}
