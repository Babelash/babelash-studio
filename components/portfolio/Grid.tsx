"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CATEGORY_LABEL, type Project, type ProjectCategory } from "@/lib/types";

const FILTERS: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "residential", label: "Residential" },
  { key: "commercial", label: "Commercial" },
  { key: "interior", label: "Interior Design" },
  { key: "urban", label: "Urban Planning" },
  { key: "concept", label: "Concept" },
];

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  return (
    <>
      <div className="flex flex-wrap gap-3 md:gap-6 mb-16">
        {FILTERS.map((f) => {
          const active = f.key === filter;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`text-xs uppercase tracking-widest2 px-5 py-2 rounded-full border transition-all ${
                active ? "bg-charcoal text-ivory border-charcoal dark:bg-ivory dark:text-charcoal" : "hairline hover:border-gold hover:text-gold"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={i % 5 === 0 ? "lg:row-span-2" : ""}
            >
              <Link href={`/portfolio/${p.slug}`} className="group block relative overflow-hidden aspect-[4/5]">
                {p.cover_image && (
                  <Image
                    src={p.cover_image}
                    alt={p.title}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/50 transition" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-ivory translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                  <div className="glass hairline border rounded-xl px-5 py-4">
                    <div className="text-[10px] tracking-widest2 uppercase text-gold mb-1">{CATEGORY_LABEL[p.category]}</div>
                    <div className="font-display text-2xl leading-tight">{p.title}</div>
                    <div className="text-[11px] uppercase tracking-widest2 opacity-80 mt-1">{p.location} · {p.year}</div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
