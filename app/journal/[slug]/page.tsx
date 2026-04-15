import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { BlogPost } from "@/lib/types";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("blog_posts").select("title,excerpt,cover_image").eq("slug", params.slug).single();
  if (!data) return {};
  return { title: data.title, description: data.excerpt ?? undefined, openGraph: { title: data.title, description: data.excerpt ?? undefined, images: data.cover_image ? [data.cover_image] : [] } };
}

export default async function JournalPost({ params }: { params: { slug: string } }) {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("blog_posts").select("*").eq("slug", params.slug).eq("status", "published").single();
  if (!data) notFound();
  const post = data as BlogPost;
  return (
    <article className="pt-40 pb-24 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-xs tracking-widest2 uppercase text-gold mb-4">Journal</div>
        <h1 className="font-display text-4xl md:text-6xl leading-[1.05] mb-6">{post.title}</h1>
        <div className="text-xs uppercase tracking-widest2 text-concrete mb-10">
          {post.published_at && new Date(post.published_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · {post.read_minutes} min read
        </div>
        {post.cover_image && (
          <div className="relative aspect-[16/10] overflow-hidden mb-12">
            <Image src={post.cover_image} alt={post.title} fill sizes="90vw" className="object-cover" priority />
          </div>
        )}
        <div className="prose max-w-none text-lg leading-relaxed whitespace-pre-wrap">{post.content}</div>
      </div>
    </article>
  );
}
