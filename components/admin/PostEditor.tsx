"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowser } from "@/lib/supabase/browser";
import type { BlogPost } from "@/lib/types";

export function PostEditor({ initial }: { initial?: BlogPost }) {
  const router = useRouter();
  const [form, setForm] = useState<Partial<BlogPost>>(initial ?? {
    slug: "", title: "", excerpt: "", content: "", cover_image: "", tags: [], read_minutes: 5, status: "draft", published_at: null,
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const supabase = createSupabaseBrowser();

  const set = <K extends keyof BlogPost>(k: K, v: BlogPost[K] | null | undefined) => setForm((f) => ({ ...f, [k]: v as any }));

  const save = async () => {
    setSaving(true); setErr(null);
    const payload: any = { ...form };
    if (payload.status === "published" && !payload.published_at) payload.published_at = new Date().toISOString();
    const q = initial ? supabase.from("blog_posts").update(payload).eq("id", initial.id) : supabase.from("blog_posts").insert(payload);
    const { error } = await q;
    setSaving(false);
    if (error) { setErr(error.message); return; }
    router.push("/admin/posts"); router.refresh();
  };

  const remove = async () => {
    if (!initial || !confirm("Delete this post?")) return;
    await supabase.from("blog_posts").delete().eq("id", initial.id);
    router.push("/admin/posts"); router.refresh();
  };

  const uploadCover = async (f: File) => {
    const path = `${Date.now()}-${f.name.replace(/[^a-z0-9.\-_]/gi, "_")}`;
    const { error } = await supabase.storage.from("blog").upload(path, f);
    if (error) { setErr(error.message); return; }
    const { data } = supabase.storage.from("blog").getPublicUrl(path);
    set("cover_image", data.publicUrl);
  };

  return (
    <div className="max-w-3xl space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Title</div>
          <input className="input-bare" value={form.title ?? ""} onChange={(e) => set("title", e.target.value)} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Slug</div>
          <input className="input-bare" value={form.slug ?? ""} onChange={(e) => set("slug", e.target.value)} /></label>
      </div>
      <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Excerpt</div>
        <input className="input-bare" value={form.excerpt ?? ""} onChange={(e) => set("excerpt", e.target.value)} /></label>
      <div>
        <div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Cover image</div>
        <div className="flex gap-3 items-center">
          <input className="input-bare" value={form.cover_image ?? ""} onChange={(e) => set("cover_image", e.target.value)} />
          <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && uploadCover(e.target.files[0])} />
        </div>
      </div>
      <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Content</div>
        <textarea rows={12} className="input-bare" value={form.content ?? ""} onChange={(e) => set("content", e.target.value)} /></label>
      <div className="grid md:grid-cols-3 gap-5">
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Tags (comma separated)</div>
          <input className="input-bare" value={(form.tags ?? []).join(", ")} onChange={(e) => set("tags", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Read minutes</div>
          <input type="number" className="input-bare" value={form.read_minutes ?? 5} onChange={(e) => set("read_minutes", Number(e.target.value))} /></label>
        <label className="block"><div className="text-[10px] uppercase tracking-widest2 text-concrete mb-1">Status</div>
          <select className="input-bare" value={form.status} onChange={(e) => set("status", e.target.value as BlogPost["status"])}>
            <option value="draft">Draft</option><option value="published">Published</option>
          </select></label>
      </div>
      <div className="flex items-center gap-4 pt-4">
        <button disabled={saving} onClick={save} className="btn-primary">{saving ? "Saving…" : "Save"}</button>
        {initial && <button onClick={remove} className="text-sm text-red-600 hover:underline">Delete</button>}
        {err && <span className="text-sm text-red-600">{err}</span>}
      </div>
    </div>
  );
}
