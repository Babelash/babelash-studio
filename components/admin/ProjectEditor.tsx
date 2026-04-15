"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase/browser";
import type { Project } from "@/lib/types";

type Form = Partial<Project>;

export function ProjectEditor({ initial }: { initial?: Project }) {
  const router = useRouter();
  const [form, setForm] = useState<Form>(initial ?? {
    slug: "", title: "", subtitle: "", category: "residential",
    location: "", year: new Date().getFullYear(), client: "", area: "", project_status_text: "",
    narrative: "", cover_image: "", gallery: [], specs: {}, featured: false, sort_order: 100, status: "draft",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const supabase = createSupabaseBrowser();

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm((f) => ({ ...f, [k]: v }));

  const upload = async (file: File, onDone: (url: string) => void) => {
    setUploading(true); setErr(null);
    const path = `${Date.now()}-${file.name.replace(/[^a-z0-9.\-_]/gi, "_")}`;
    const { error } = await supabase.storage.from("portfolio").upload(path, file, { upsert: false });
    if (error) { setErr(error.message); setUploading(false); return; }
    const { data } = supabase.storage.from("portfolio").getPublicUrl(path);
    onDone(data.publicUrl);
    setUploading(false);
  };

  const save = async () => {
    setSaving(true); setErr(null);
    const payload = { ...form };
    const q = initial
      ? supabase.from("projects").update(payload).eq("id", initial.id)
      : supabase.from("projects").insert(payload);
    const { error } = await q;
    setSaving(false);
    if (error) { setErr(error.message); return; }
    router.push("/admin/projects"); router.refresh();
  };

  const remove = async () => {
    if (!initial) return;
    if (!confirm("Delete this project?")) return;
    await supabase.from("projects").delete().eq("id", initial.id);
    router.push("/admin/projects"); router.refresh();
  };

  return (
    <div className="max-w-3xl space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Title</div>
          <input className="input-bare" value={form.title ?? ""} onChange={(e) => set("title", e.target.value)} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Slug</div>
          <input className="input-bare" value={form.slug ?? ""} onChange={(e) => set("slug", e.target.value)} /></label>
      </div>
      <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Subtitle</div>
        <input className="input-bare" value={form.subtitle ?? ""} onChange={(e) => set("subtitle", e.target.value)} /></label>
      <div className="grid md:grid-cols-3 gap-5">
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Category</div>
          <select className="input-bare" value={form.category} onChange={(e) => set("category", e.target.value as Project["category"])}>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="interior">Interior</option>
            <option value="urban">Urban</option>
            <option value="concept">Concept</option>
          </select></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Location</div>
          <input className="input-bare" value={form.location ?? ""} onChange={(e) => set("location", e.target.value)} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Year</div>
          <input type="number" className="input-bare" value={form.year ?? ""} onChange={(e) => set("year", Number(e.target.value))} /></label>
      </div>
      <div className="grid md:grid-cols-3 gap-5">
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Client</div>
          <input className="input-bare" value={form.client ?? ""} onChange={(e) => set("client", e.target.value)} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Area</div>
          <input className="input-bare" value={form.area ?? ""} onChange={(e) => set("area", e.target.value)} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Status text</div>
          <input className="input-bare" value={form.project_status_text ?? ""} onChange={(e) => set("project_status_text", e.target.value)} /></label>
      </div>
      <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Narrative</div>
        <textarea rows={5} className="input-bare resize-none" value={form.narrative ?? ""} onChange={(e) => set("narrative", e.target.value)} /></label>

      <div>
        <div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Cover image</div>
        <div className="flex gap-3 items-center">
          <input className="input-bare" placeholder="https://… or upload" value={form.cover_image ?? ""} onChange={(e) => set("cover_image", e.target.value)} />
          <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], (url) => set("cover_image", url))} />
        </div>
      </div>

      <div>
        <div className="text-[10px] uppercase tracking-widest2 text-concrete mb-2">Gallery (one URL per line)</div>
        <textarea rows={4} className="input-bare" value={(form.gallery ?? []).join("\n")} onChange={(e) => set("gallery", e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))} />
        <input type="file" multiple accept="image/*" className="mt-3" onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          for (const f of files) await upload(f, (url) => set("gallery", [...(form.gallery ?? []), url]));
        }} />
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <label className="flex items-center gap-3"><input type="checkbox" checked={!!form.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured</label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Sort order</div>
          <input type="number" className="input-bare" value={form.sort_order ?? 0} onChange={(e) => set("sort_order", Number(e.target.value))} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Status</div>
          <select className="input-bare" value={form.status} onChange={(e) => set("status", e.target.value as Project["status"])}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select></label>
      </div>

      <div className="flex items-center gap-4 pt-4">
        <button disabled={saving || uploading} onClick={save} className="btn-primary">{saving ? "Saving…" : "Save"}</button>
        {initial && <button onClick={remove} className="text-sm text-red-600 hover:underline">Delete</button>}
        {uploading && <span className="text-sm text-concrete">Uploading…</span>}
        {err && <span className="text-sm text-red-600">{err}</span>}
      </div>
    </div>
  );
}
