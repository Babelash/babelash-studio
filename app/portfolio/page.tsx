import type { Metadata } from "next";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";
import { PortfolioGrid } from "@/components/portfolio/Grid";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Portfolio" };
export const revalidate = 60;

export default async function PortfolioPage() {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("projects").select("*").eq("status", "published").order("sort_order");
  const projects = (data ?? []) as Project[];
  return (
    <div className="pt-40 pb-24 px-6 md:px-10">
      <div className="max-w-[1500px] mx-auto">
        <Reveal>
          <div className="text-xs tracking-widest2 uppercase text-gold mb-6">Portfolio</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display text-5xl md:text-8xl leading-[0.95] max-w-5xl mb-16">
            A decade of <em className="text-gold not-italic">considered</em> spaces.
          </h1>
        </Reveal>
        <PortfolioGrid projects={projects} />
      </div>
    </div>
  );
}
