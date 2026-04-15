import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/Reveal";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="pt-40 pb-24 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-16">
        <div className="md:col-span-7">
          <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-6">Begin</div></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-10">
              Tell us <em className="text-gold not-italic">what you&apos;re building</em>.
            </h1>
          </Reveal>
          <Reveal delay={0.2}><ContactForm /></Reveal>
        </div>
        <aside className="md:col-span-5 md:border-l hairline md:pl-10 space-y-10">
          <Reveal>
            <div>
              <div className="text-xs tracking-widest2 uppercase text-gold mb-4">Studio</div>
              <div className="font-display text-3xl leading-tight">Paris</div>
              <div className="text-concrete mt-2 leading-relaxed flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-gold flex-none" />
                <span>14 Rue des Arts<br />75003 Paris, France</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-3">
              <a className="flex items-center gap-3 hover:text-gold transition" href="mailto:studio@babelash.studio"><Mail size={16} className="text-gold" /> studio@babelash.studio</a>
              <a className="flex items-center gap-3 hover:text-gold transition" href="tel:+33100000000"><Phone size={16} className="text-gold" /> +33 1 00 00 00 00</a>
              <div className="flex items-center gap-3 text-concrete"><Clock size={16} className="text-gold" /> Mon–Fri · 10:00 – 18:00 CET</div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden border hairline">
              <iframe
                title="Studio location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.351,48.861,2.365,48.870&layer=mapnik&marker=48.8655,2.358"
                className="absolute inset-0 w-full h-full grayscale contrast-125"
                loading="lazy"
              />
            </div>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
