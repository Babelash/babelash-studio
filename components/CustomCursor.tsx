"use client";
import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    document.documentElement.classList.add("custom-cursor-on");

    let x = 0, y = 0, rx = 0, ry = 0;
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const tick = () => {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      if (dot.current) dot.current.style.transform = `translate(${x - 3}px, ${y - 3}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      raf = requestAnimationFrame(tick);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const hover = t.closest("a,button,[data-cursor-hover]");
      if (ring.current) ring.current.classList.toggle("scale-[1.8]", !!hover);
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    let raf = requestAnimationFrame(tick);
    return () => {
      document.documentElement.classList.remove("custom-cursor-on");
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="pointer-events-none fixed top-0 left-0 z-[60] w-9 h-9 rounded-full border hairline transition-[transform,opacity] duration-150 ease-out" style={{ mixBlendMode: "difference", borderColor: "#c9a96e" }} />
      <div ref={dot} className="pointer-events-none fixed top-0 left-0 z-[60] w-1.5 h-1.5 rounded-full bg-gold" />
    </>
  );
}
