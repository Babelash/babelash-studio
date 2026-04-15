"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../Reveal";

const QUOTES = [
  { quote: "Babelash didn't just design our home — they designed the way we experience every morning in it.", author: "A. Moreau", role: "Private Client, Glass Refuge" },
  { quote: "A practice with the rarest gift: restraint. Every line earns its place.", author: "L. Tanaka", role: "Director, Kyoto Cultural Foundation" },
  { quote: "Working with the studio felt less like commissioning a building and more like commissioning a philosophy.", author: "M. Khalil", role: "Founder, Terra Atelier" },
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % QUOTES.length), 6500);
    return () => clearInterval(t);
  }, []);
  const q = QUOTES[idx];
  return (
    <section className="py-32 md:py-48 px-6 md:px-10">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal><div className="text-xs tracking-widest2 uppercase text-gold mb-8">Voices</div></Reveal>
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl md:text-5xl leading-tight"
          >
            <span className="text-gold">“</span>{q.quote}<span className="text-gold">”</span>
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-10 text-xs uppercase tracking-widest2 text-concrete">
          {q.author} — {q.role}
        </div>
        <div className="mt-8 flex items-center justify-center gap-2">
          {QUOTES.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`Quote ${i + 1}`} className={`h-px transition-all ${i === idx ? "w-10 bg-gold" : "w-5 bg-concrete/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
