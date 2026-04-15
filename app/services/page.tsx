import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Compass, Home, Building2, Trees, Layers, Ruler } from "lucide-react";

export const metadata: Metadata = { title: "Services" };

const SERVICES = [
  { icon: Ruler, title: "Architectural Design", body: "From initial sketch to final detail. Ground-up residential, cultural, and commercial projects with full documentation and on-site oversight." },
  { icon: Home, title: "Interior Design", body: "Considered material palettes, custom millwork, lighting strategy, and carefully sourced furnishings that complete the architecture." },
  { icon: Building2, title: "Urban Planning", body: "Phased masterplans for mixed-use districts, waterfronts, and public realms — knitting new work into existing fabric." },
  { icon: Layers, title: "3D Visualization", body: "Cinematic, atmospheric renderings and immersive walkthroughs produced in-house to communicate mood before construction." },
  { icon: Compass, title: "Project Management", body: "Coordination between clients, consultants, and contractors across phases — protecting design intent through to handover." },
  { icon: Trees, title: "Renovation & Restoration", body: "Sensitive interventions to heritage buildings, balancing conservation with the needs of contemporary life." },
];

const PROCESS = [
  { n: "01", title: "Discovery", body: "We listen. Site visits, conversations, and research — we work to understand the brief beneath the brief." },
  { n: "02", title: "Concept", body: "Sketches, models, and material studies. We test ideas fearlessly before a single line is committed." },
  { n: "03", title: "Design", body: "Technical development, coordination with consultants, and production of a complete drawing set." },
  { n: "04", title: "Build", body: "On-site supervision, contractor coordination, and tight oversight of every detail through completion." },
  { n: "05", title: "Deliver", body: "Handover, documentation, and an ongoing relationship as the building settles into its life." },
];

export default function ServicesPage() {
  return (
    <div className="pt-40">
      <section className="px-6 md:px-10 pb-24">
        <div className="max-w-[1400px] mx-auto">
          <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-6">Services</div></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display text-5xl md:text-8xl leading-[0.95] max-w-5xl mb-20">
              Six disciplines, <em className="text-gold not-italic">one practice</em>.
            </h1>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="group border hairline p-8 h-full transition-all duration-500 hover:bg-charcoal hover:text-ivory dark:hover:bg-ivory dark:hover:text-charcoal">
                  <s.icon size={28} className="text-gold mb-6" />
                  <div className="font-display text-2xl mb-3">{s.title}</div>
                  <p className="text-concrete group-hover:text-ivory/80 dark:group-hover:text-charcoal/70 leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
        <div className="max-w-[1400px] mx-auto">
          <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-6">Our Process</div></Reveal>
          <Reveal delay={0.1}><h2 className="font-display text-4xl md:text-6xl leading-tight mb-16">How we work.</h2></Reveal>
          <div className="relative">
            <div className="absolute left-0 right-0 top-8 h-px bg-gold/40 hidden md:block" />
            <div className="grid md:grid-cols-5 gap-10">
              {PROCESS.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.12}>
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border hairline bg-[var(--bg)] relative z-10 flex items-center justify-center font-display text-lg text-gold mb-6">
                      {p.n}
                    </div>
                    <div className="font-display text-xl mb-2">{p.title}</div>
                    <p className="text-sm text-concrete leading-relaxed">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}