"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <div className="mt-4 space-y-3">
        <input className="w-full rounded border border-neutral-800 bg-neutral-900 p-2" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <button onClick={() => signIn("email", { email })} className="w-full rounded bg-emerald-600 px-4 py-2 text-white">Sign in with Email</button>
        <button onClick={() => signIn("github")} className="w-full rounded border border-neutral-600 px-4 py-2">Sign in with GitHub</button>
      </div>
    </main>
  );
}
