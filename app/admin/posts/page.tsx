import Link from "next/link";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { BlogPost } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminPosts() {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("blog_posts").select("*").order("created_at", { ascending: false });
  const posts = (data ?? []) as BlogPost[];
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl">Journal</h1>
        <Link href="/admin/posts/new" className="btn-primary">+ New Post</Link>
      </div>
      <div className="border hairline">
        {posts.map((p) => (
          <Link key={p.id} href={`/admin/posts/${p.id}`} className="flex items-center justify-between px-5 py-4 border-b hairline last:border-b-0 hover:bg-black/5 dark:hover:bg-white/5">
            <div>
              <div className="font-display text-xl">{p.title}</div>
              <div className="text-xs uppercase tracking-widest2 text-concrete">{p.status} · {p.tags.join(", ")}</div>
            </div>
            <div className="text-sm text-concrete">Edit →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
