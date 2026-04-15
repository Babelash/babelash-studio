import Link from "next/link";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminProjects() {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("projects").select("*").order("sort_order");
  const projects = (data ?? []) as Project[];
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Projects</h1>
        <Link href="/admin/projects/new" className="btn-primary">+ New Project</Link>
      </div>
      <div className="border hairline divide-y divide-[color-mix(in_srgb,currentColor_10%,transparent)]">
        {projects.map((p) => (
          <Link key={p.id} href={`/admin/projects/${p.id}`} className="flex items-center justify-between px-5 py-4 hover:bg-black/5 dark:hover:bg-white/5 transition">
            <div>
              <div className="font-display text-xl">{p.title}</div>
              <div className="text-xs uppercase tracking-widest2 text-concrete">{p.category} · {p.location} · {p.year} {p.featured ? "· ★ featured" : ""} · {p.status}</div>
            </div>
            <div className="text-sm text-concrete">Edit →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
