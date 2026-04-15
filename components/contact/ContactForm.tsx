"use client";
import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/browser";
import { motion, AnimatePresence } from "framer-motion";

const PROJECT_TYPES = ["Residential", "Commercial", "Interior Design", "Urban Planning", "Renovation", "Other"];
const BUDGETS = ["< €250k", "€250k – €1M", "€1M – €5M", "€5M+", "Prefer not to say"];

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true); setError(null);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || "") || null,
      project_type: String(fd.get("project_type") || "") || null,
      budget_range: String(fd.get("budget_range") || "") || null,
      message: String(fd.get("message") || ""),
    };
    const supabase = createSupabaseBrowser();
    const { error } = await supabase.from("contact_submissions").insert(payload);
    setLoading(false);
    if (error) { setStatus("error"); setError(error.message); return; }
    setStatus("ok");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Name</div>
          <input name="name" required className="input-bare" /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Email</div>
          <input name="email" type="email" required className="input-bare" /></label>
      </div>
      <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Phone (optional)</div>
        <input name="phone" className="input-bare" /></label>
      <div className="grid md:grid-cols-2 gap-6">
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Project type</div>
          <select name="project_type" className="input-bare">
            <option value="">Select…</option>
            {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Budget range</div>
          <select name="budget_range" className="input-bare">
            <option value="">Select…</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select></label>
      </div>
      <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Message</div>
        <textarea name="message" required rows={5} className="input-bare resize-none" /></label>

      <div className="flex items-center justify-between pt-4">
        <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
          {loading ? "Sending…" : "Send Message →"}
        </button>
        <AnimatePresence>
          {status === "ok" && (
            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="text-sm text-gold">Thank you — we will be in touch.</motion.div>
          )}
          {status === "error" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-600">Something went wrong. {error}</motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
