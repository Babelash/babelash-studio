"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2400&auto=format&fit=crop"
          alt="Architectural hero"
          fill priority sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/70" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-end pb-24 px-6 md:px-16 max-w-[1400px] mx-auto text-ivory">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} className="text-xs tracking-widest2 uppercase mb-6 text-gold">
          Babelash Architecture Studio
        </motion.div>
        <h1 className="font-display text-[10vw] md:text-[7vw] leading-[0.95] max-w-6xl">
          {"Where Vision".split("").map((c, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.03, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="inline-block">
              {c === " " ? "\u00A0" : c}
            </motion.span>
          ))}
          <br />
          <em className="not-italic">
            {"Meets Structure.".split("").map((c, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 + i * 0.03, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="inline-block text-gold">
                {c === " " ? "\u00A0" : c}
              </motion.span>
            ))}
          </em>
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8 }} className="mt-10 flex items-center gap-6">
          <Link href="/portfolio" className="group inline-flex items-center gap-4 text-sm uppercase tracking-widest2 border border-ivory/60 rounded-full px-6 py-3 hover:bg-ivory hover:text-charcoal transition-all">
            Explore Our Work
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/contact" className="text-sm uppercase tracking-widest2 hover:text-gold transition">Start a project</Link>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/70 text-[10px] tracking-widest2 uppercase">
        Scroll
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-px h-10 mx-auto mt-2 bg-ivory/40" />
      </motion.div>
    </section>
  );
}