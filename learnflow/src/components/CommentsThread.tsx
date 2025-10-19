"use client";
import useSWR from "swr";
import { useState } from "react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function CommentsThread({ entityType, entityId }: { entityType: "module" | "project"; entityId: string }) {
  const { data, mutate } = useSWR(`/api/comments?entityType=${entityType}&entityId=${entityId}`, fetcher);
  const [content, setContent] = useState("");
  const comments = data?.comments ?? [];

  async function post() {
    if (!content.trim()) return;
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entityType, entityId, content }),
    });
    if (res.ok) {
      setContent("");
      mutate();
    }
  }

  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <h3 className="text-lg font-medium">Comments</h3>
      <div className="mt-3 space-y-3">
        {comments.map((c: any) => (
          <div key={c.id} className="rounded border border-neutral-800 p-2">
            <p className="text-sm"><span className="font-medium">{c.user?.name || "User"}</span>{c.user?.role === "mentor" && <span className="ml-2 rounded bg-emerald-800 px-2 py-0.5 text-xs">Mentor</span>}</p>
            <p className="text-sm text-neutral-300">{c.content}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="flex-1 rounded border border-neutral-800 bg-neutral-950 p-2" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write a comment" />
        <button onClick={post} className="rounded bg-emerald-600 px-3 py-2 text-sm text-white">Post</button>
      </div>
    </div>
  );
}
