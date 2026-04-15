import { notFound } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { BlogPost } from "@/lib/types";
import { PostEditor } from "@/components/admin/PostEditor";

export const dynamic = "force-dynamic";

export default async function EditPost({ params }: { params: { id: string } }) {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("blog_posts").select("*").eq("id", params.id).single();
  if (!data) notFound();
  return <div><h1 className="font-display text-3xl mb-8">Edit · {data.title}</h1><PostEditor initial={data as BlogPost} /></div>;
}
