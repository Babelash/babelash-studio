import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import { createClient } from "@supabase/supabase-js";
import type { Project } from "@/lib/types";
import { CATEGORY_LABEL } from "@/lib/types";
import { Lightbox } from "@/components/portfolio/Lightbox";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "lucide-react";

export const revalidate = 60;

export async function generateStaticParams() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data } = await supabase.from("projects").select("slug").eq("status", "published");
  return (data ?? []).map((p) => ({ slug: p.slug as string }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("projects").select("title,subtitle,cover_image").eq("slug", params.slug).single();
  if (!data) return {};
  return {
    title: data.title,
    description: data.subtitle ?? undefined,
    openGraph: { title: data.title, description: data.subtitle ?? undefined, images: data.cover_image ? [data.cover_image] : [] },
  };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("projects").select("*").eq("slug", params.slug).eq("status", "published").single();
  if (!data) notFound();
  const project = data as Project;

  const { data: allData } = await supabase
    .from("projects")
    .select("slug,title,cover_image,category")
    .eq("status", "published")
    .order("sort_order");
  const all = allData ?? [];
  const idx = all.findIndex((p) => p.slug === project.slug);
  const next = all[(idx + 1) % all.length];

  const specs: Array<[string, string | number | null]> = [
    ["Client", project.client],
    ["Location", project.location],
    ["Area", project.area],
    ["Year", project.year],
    ["Status", project.project_status_text],
    ["Category", CATEGORY_LABEL[project.category]],
  ];

  return (
    <article>
      <section className="relative h-[90vh] min-h-[520px] overflow-hidden">
        {project.cover_image && (
          <Image src={project.cover_image} alt={project.title} fill priority sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/70" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-16 max-w-[1400px] mx-auto text-ivory">
          <div className="text-xs tracking-widest2 uppercase text-gold mb-4">{CATEGORY_LABEL[project.category]}</div>
          <h1 className="font-display text-5xl md:text-8xl leading-[0.95]">{project.title}</h1>
          {project.subtitle && <p className="mt-4 text-lg md:text-2xl font-display italic opacity-90">{project.subtitle}</p>}
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-8">
            <Reveal>
              <div className="text-xs tracking-widest2 uppercase text-gold mb-6">Narrative</div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="font-display text-2xl md:text-3xl leading-[1.4]">
                {project.narrative}
              </div>
            </Reveal>
          </div>
          <aside className="md:col-span-4 md:border-l hairline md:pl-10">
            <div className="text-xs tracking-widest2 uppercase text-gold mb-6">Specifications</div>
            <dl className="space-y-5">
              {specs.filter(([, v]) => v).map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b hairline pb-4">
                  <dt className="text-[11px] uppercase tracking-widest2 text-concrete">{k}</dt>
                  <dd className="text-sm font-medium text-right">{String(v)}</dd>
                </div>
              ))}
              {Object.entries(project.specs || {}).map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b hairline pb-4">
                  <dt className="text-[11px] uppercase tracking-widest2 text-concrete capitalize">{k}</dt>
                  <dd className="text-sm font-medium text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="py-16 md:py-24 px-6 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-10">Gallery</div></Reveal>
            <Lightbox images={project.gallery} alt={project.title} />
          </div>
        </section>
      )}

      {next && (
        <section className="relative h-[70vh] min-h-[420px] overflow-hidden mt-24 group">
          <Link href={`/portfolio/${next.slug}`} className="absolute inset-0 block">
            {next.cover_image && <Image src={next.cover_image} alt={next.title} fill sizes="100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />}
            <div className="absolute inset-0 bg-black/55 group-hover:bg-black/40 transition" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-ivory">
              <div className="text-xs tracking-widest2 uppercase text-gold mb-4">Next Project</div>
              <div className="font-display text-5xl md:text-7xl">{next.title}</div>
              <div className="mt-6 inline-flex items-center gap-3 text-sm uppercase tracking-widest2">
                Continue <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
              </div>
            </div>
          </Link>
        </section>
      )}
    </article>
  );
}
