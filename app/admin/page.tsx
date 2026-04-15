import Link from "next/link";
import { createSupabaseServer } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const supabase = createSupabaseServer();
  const [{ count: projects }, { count: posts }, { count: inbox }] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("blog_posts").select("*", { count: "exact", head: true }),
    supabase.from("contact_submissions").select("*", { count: "exact", head: true }).eq("handled", false),
  ]);
  const tiles = [
    { href: "/admin/projects", label: "Projects", count: projects ?? 0 },
    { href: "/admin/posts", label: "Journal posts", count: posts ?? 0 },
    { href: "/admin/submissions", label: "Unread messages", count: inbox ?? 0 },
    { href: "/admin/assets", label: "Assets (CV)", count: null as number | null },
  ];
  return (
    <div>
      <div className="text-xs tracking-widest2 uppercase text-gold mb-2">Dashboard</div>
      <h1 className="font-display text-4xl md:text-5xl mb-10">Welcome back.</h1>
      <div className="grid md:grid-cols-4 gap-4">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className="border hairline p-6 hover:border-gold transition">
            <div className="text-xs uppercase tracking-widest2 text-concrete">{t.label}</div>
            <div className="font-display text-4xl mt-3">{t.count ?? "—"}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
