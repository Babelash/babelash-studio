"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase/browser";

export function CvUploader() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const supabase = createSupabaseBrowser();

  const onFile = async (f: File) => {
    setBusy(true); setErr(null);
    const path = `cv-${Date.now()}.pdf`;
    const { error: upErr } = await supabase.storage.from("cv").upload(path, f, { contentType: f.type || "application/pdf", upsert: true });
    if (upErr) { setErr(upErr.message); setBusy(false); return; }
    const { data } = supabase.storage.from("cv").getPublicUrl(path);
    const { error: dbErr } = await supabase.from("site_assets").upsert({
      key: "cv", label: f.name, url: data.publicUrl, size_bytes: f.size, mime_type: f.type || "application/pdf",
    });
    if (dbErr) { setErr(dbErr.message); setBusy(false); return; }
    setBusy(false);
    router.refresh();
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
      {busy && <div className="text-sm text-concrete mt-2">Uploading…</div>}
      {err && <div className="text-sm text-red-600 mt-2">{err}</div>}
    </div>
  );
}
