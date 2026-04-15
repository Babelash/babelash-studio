"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase/browser";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr(null);
    const { error } = await createSupabaseBrowser().auth.signInWithPassword({ email, password: pwd });
    setLoading(false);
    if (error) { setErr(error.message); return; }
    router.push("/admin"); router.refresh();
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <form onSubmit={submit} className="w-full max-w-sm border hairline p-10 bg-[var(--bg)]">
        <div className="font-display text-3xl mb-8">Admin</div>
        <label className="block mb-5">
          <div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Email</div>
          <input required value={email} onChange={(e) => setEmail(e.target.value)} className="input-bare" type="email" />
        </label>
        <label className="block mb-8">
          <div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Password</div>
          <input required value={pwd} onChange={(e) => setPwd(e.target.value)} className="input-bare" type="password" />
        </label>
        <button className="btn-primary w-full justify-center" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
        {err && <div className="mt-4 text-sm text-red-600">{err}</div>}
      </form>
    </div>
  );
}
