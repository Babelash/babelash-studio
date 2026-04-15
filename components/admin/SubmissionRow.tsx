"use client";
import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/browser";
import type { ContactSubmission } from "@/lib/types";

export function SubmissionRow({ row }: { row: ContactSubmission }) {
  const [open, setOpen] = useState(false);
  const [handled, setHandled] = useState(row.handled);
  const toggle = async () => {
    const next = !handled;
    setHandled(next);
    await createSupabaseBrowser().from("contact_submissions").update({ handled: next }).eq("id", row.id);
  };
  return (
    <div className="border-b hairline last:border-b-0">
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-black/5 dark:hover:bg-white/5">
        <div>
          <div className="font-display text-lg">{row.name} <span className="text-concrete text-sm">· {row.email}</span></div>
          <div className="text-xs uppercase tracking-widest2 text-concrete">
            {new Date(row.created_at).toLocaleString()} {row.project_type ? `· ${row.project_type}` : ""} {row.budget_range ? `· ${row.budget_range}` : ""} {handled ? "· ✓ handled" : ""}
          </div>
        </div>
        <span className="text-sm text-concrete">{open ? "▾" : "▸"}</span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          {row.phone && <div className="text-sm text-concrete mb-3">Phone: {row.phone}</div>}
          <div className="whitespace-pre-wrap leading-relaxed">{row.message}</div>
          <div className="flex gap-3 mt-4">
            <a className="btn-primary" href={`mailto:${row.email}`}>Reply by email →</a>
            <button onClick={toggle} className="text-sm text-concrete hover:text-gold">{handled ? "Mark unread" : "Mark handled"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
