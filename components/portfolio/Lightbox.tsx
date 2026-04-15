"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export function Lightbox({ images, alt }: { images: string[]; alt: string }) {
  const [idx, setIdx] = useState<number | null>(null);
  const open = idx !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setIdx((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, images.length]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {images.map((src, i) => (
          <button key={i} onClick={() => setIdx(i)} className="relative block aspect-[4/3] overflow-hidden group">
            <Image src={src} alt={`${alt} ${i + 1}`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
            <button onClick={() => setIdx(null)} aria-label="Close" className="absolute top-6 right-6 text-ivory hover:text-gold transition"><X size={28} /></button>
            <button onClick={() => setIdx((i) => (i! - 1 + images.length) % images.length)} aria-label="Previous" className="absolute left-4 md:left-10 text-ivory hover:text-gold transition"><ChevronLeft size={36} /></button>
            <button onClick={() => setIdx((i) => (i! + 1) % images.length)} aria-label="Next" className="absolute right-4 md:right-10 text-ivory hover:text-gold transition"><ChevronRight size={36} /></button>
            <motion.div key={idx} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }} className="relative w-full h-full max-w-6xl max-h-[85vh]">
              <Image src={images[idx!]} alt={alt} fill sizes="90vw" className="object-contain" priority />
            </motion.div>
            <div className="absolute bottom-5 left-0 right-0 text-center text-ivory/70 text-xs tracking-widest2 uppercase">{(idx! + 1).toString().padStart(2, "0")} / {images.length.toString().padStart(2, "0")}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
