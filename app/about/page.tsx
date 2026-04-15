import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { createSupabaseServer } from "@/lib/supabase/server";
import { Download } from "lucide-react";

export const metadata: Metadata = { title: "About" };
export const revalidate = 60;

const TIMELINE = [
  { year: "2015", title: "Studio founded in Paris", body: "Babelash opens with a single commission — a rural chapel in Provence." },
  { year: "2018", title: "First international award", body: "Recognized by ArchDaily for the Kyoto Pavilion concept." },
  { year: "2021", title: "Expansion to Dubai", body: "Second studio opens to serve Middle Eastern and South Asian projects." },
  { year: "2024", title: "Monograph published", body: "\"Slow Buildings\" — a ten-year retrospective — released by Lars Müller." },
  { year: "2026", title: "Ten completed projects on four continents", body: "The studio is now a team of twelve, committed to thoughtful practice." },
];

const EXPERTISE = [
  { title: "Architectural Design", body: "Residential, cultural, and commercial projects from concept to construction." },
  { title: "Interior Design", body: "Considered material palettes, custom millwork, and bespoke furnishings." },
  { title: "Urban Planning", body: "Phased masterplans for mixed-use districts and public realms." },
  { title: "3D Visualization", body: "Cinematic renderings to communicate atmosphere before a brick is laid." },
];

function formatBytes(b?: number | null) {
  if (!b) return "";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0; let n = b;
  while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(n < 10 ? 1 : 0)} ${units[i]}`;
}

export default async function AboutPage() {
  const supabase = createSupabaseServer();
  const { data: cv } = await supabase.from("site_assets").select("*").eq("key", "cv").single();

  return (
    <div className="pt-40">
      <section className="px-6 md:px-10 pb-24">
        <div className="max-w-[1500px] mx-auto grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop" alt="Studio portrait" fill sizes="(min-width:768px) 42vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="md:col-span-7">
            <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-6">About the Studio</div></Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-10">
                Architecture as a <em className="text-gold not-italic">slow craft</em>.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="prose max-w-none text-concrete leading-relaxed space-y-6">
                <p>
                  Babelash Architecture Studio is an independent practice founded in Paris in 2015. We are a small team of
                  twelve — architects, interior designers, and urbanists — working on a deliberately limited number of projects
                  each year so that every commission receives the attention it deserves.
                </p>
                <p>
                  We believe the best buildings are quiet. They are places where the light changes, the seasons pass, and the
                  people inside become the story. Our role is to build the stage and then step back.
                </p>
              </div>
            </Reveal>
            {cv?.url && (
              <Reveal delay={0.3}>
                <a href={cv.url} target="_blank" rel="noreferrer" className="btn-primary mt-10">
                  <Download size={16} /> Download CV {cv.size_bytes ? <span className="text-concrete normal-case text-[10px]">· {formatBytes(cv.size_bytes)}</span> : null}
                </a>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="max-w-[1400px] mx-auto">
          <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-6">Journey</div></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-16">A ten-year arc.</h2>
          </Reveal>
          <ol className="relative border-l hairline ml-2 md:ml-6 space-y-14">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08}>
                <li className="pl-8 relative">
                  <div className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-gold" />
                  <div className="text-xs tracking-widest2 uppercase text-concrete">{t.year}</div>
                  <div className="font-display text-2xl md:text-3xl mt-1">{t.title}</div>
                  <p className="text-concrete mt-2 max-w-2xl">{t.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="max-w-[1400px] mx-auto">
          <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-6">Expertise</div></Reveal>
          <Reveal delay={0.1}><h2 className="font-display text-4xl md:text-6xl leading-tight mb-16">What we do, carefully.</h2></Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {EXPERTISE.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08}>
                <div className="border hairline p-8 hover:border-gold transition-colors">
                  <div className="font-display text-2xl mb-2">{e.title}</div>
                  <p className="text-concrete">{e.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-32">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal>
            <blockquote className="font-display text-3xl md:text-5xl leading-tight">
              <span className="text-gold">“</span>Design, for us, is an act of listening — first to the site, then to the people,
              and only then to ourselves.<span className="text-gold">”</span>
            </blockquote>
          </Reveal>
        </div>
      </section>
    </div>
  );
}