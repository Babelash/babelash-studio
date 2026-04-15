import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { BlogPost } from "@/lib/types";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Journal" };
export const revalidate = 60;

export default async function JournalPage() {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("blog_posts").select("*").eq("status", "published").order("published_at", { ascending: false });
  const posts = (data ?? []) as BlogPost[];
  return (
    <div className="pt-40 pb-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-6">Journal</div></Reveal>
        <Reveal delay={0.1}><h1 className="font-display text-5xl md:text-8xl leading-[0.95] max-w-5xl mb-16">Notes from the studio.</h1></Reveal>
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  {p.cover_image && <Image src={p.cover_image} alt={p.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />}
                </div>
                <div className="text-xs uppercase tracking-widest2 text-concrete">{p.published_at && new Date(p.published_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} · {p.read_minutes} min read</div>
                <h2 className="font-display text-3xl md:text-4xl mt-3 group-hover:text-gold transition">{p.title}</h2>
                {p.excerpt && <p className="text-concrete mt-3 leading-relaxed">{p.excerpt}</p>}
              </Link>
            </Reveal>
          ))}
          {posts.length === 0 && <div className="text-concrete">No posts yet.</div>}
        </div>
      </div>
    </div>
  );
}
