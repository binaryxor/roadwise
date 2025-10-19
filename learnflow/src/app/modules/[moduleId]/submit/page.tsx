"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function ProjectSubmitPage() {
  const params = useParams<{ moduleId: string }>();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setLoading(true);
    const form = new FormData();
    form.set("title", title);
    form.set("description", description);
    form.set("repoUrl", repoUrl);
    const res = await fetch(`/api/modules/${params.moduleId}/submit-project`, { method: "POST", body: form });
    const data = await res.json();
    setLoading(false);
    if (data?.project?.id) router.push(`/projects/${data.project.id}`);
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold">Submit Project</h1>
      <div className="mt-4 space-y-3">
        <input className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" placeholder="GitHub Repo URL" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} />
        <button onClick={onSubmit} disabled={loading} className="rounded bg-emerald-600 px-4 py-2 text-white disabled:opacity-50">{loading ? "Submitting..." : "Submit"}</button>
      </div>
    </main>
  );
}
