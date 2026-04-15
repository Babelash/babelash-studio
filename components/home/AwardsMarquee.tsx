"use client";
const AWARDS = [
  "Dezeen Awards · Shortlist 2025",
  "ArchDaily Building of the Year",
  "World Architecture Festival",
  "AIA Honor Award",
  "Architizer A+ Finalist",
  "RIBA International Prize",
  "Wallpaper* Design Awards",
  "Frame Awards · Winner",
];

export function AwardsMarquee() {
  const doubled = [...AWARDS, ...AWARDS];
  return (
    <section className="py-20 border-y hairline overflow-hidden">
      <div className="marquee-track animate-marquee">
        {doubled.map((a, i) => (
          <span key={i} className="flex items-center gap-10 pr-10 font-display text-2xl md:text-4xl whitespace-nowrap">
            <span className="text-gold">✦</span> {a}
          </span>
        ))}
      </div>
    </section>
  );
}
