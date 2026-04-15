"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORY_LABEL, type Project } from "@/lib/types";
import { Reveal } from "../Reveal";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-16 gap-6 flex-wrap">
          <Reveal>
            <div>
              <div className="text-xs tracking-widest2 uppercase text-gold mb-4">Selected Work</div>
              <h2 className="font-display text-4xl md:text-6xl leading-tight">Featured projects</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/portfolio" className="text-sm uppercase tracking-widest2 border-b hairline pb-1 hover:text-gold hover:border-gold transition">
              View all →
            </Link>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-12 gap-6 md:gap-10">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className={i === 0 ? "md:col-span-7" : "md:col-span-5"}>
              <Link href={`/portfolio/${p.slug}`} className="group block">
                <motion.div
                  whileHover="hover"
                  className="relative overflow-hidden aspect-[4/5]"
                >
                  <motion.div variants={{ hover: { scale: 1.06 } }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
                    {p.cover_image && (
                      <Image src={p.cover_image} alt={p.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                    )}
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                  <motion.div variants={{ hover: { y: 0, opacity: 1 } }} initial={{ y: 20, opacity: 0.9 }} transition={{ duration: 0.6 }} className="absolute inset-x-0 bottom-0 p-6 md:p-10 text-ivory">
                    <div className="text-[11px] tracking-widest2 uppercase text-gold mb-2">{CATEGORY_LABEL[p.category]}</div>
                    <div className="font-display text-2xl md:text-4xl leading-tight">{p.title}</div>
                    <div className="text-xs uppercase tracking-widest2 mt-2 opacity-80">{p.location} · {p.year}</div>
                  </motion.div>
                </motion.div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
