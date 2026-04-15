"use client";
import Image from "next/image";
import { Reveal } from "../Reveal";

export function Philosophy() {
  return (
    <section className="py-32 md:py-48 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5 md:col-start-1 order-2 md:order-1">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?q=80&w=1600&auto=format&fit=crop"
              alt="Atmospheric concrete"
              fill sizes="(min-width:768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7 order-1 md:order-2">
          <Reveal>
            <div className="text-xs tracking-widest2 uppercase text-gold mb-6">Our Philosophy</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">
              We do not design buildings. <br />
              <em className="text-gold not-italic">We design the silence</em> they hold.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-concrete max-w-xl leading-relaxed">
              Every structure begins as a question about how people want to live, work, and gather. We listen first — to the site,
              the light, the weather, the client — and then we propose the simplest, most honest form that answers what we heard.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}