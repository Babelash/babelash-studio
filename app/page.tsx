import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { AwardsMarquee } from "@/components/home/AwardsMarquee";
import { Testimonials } from "@/components/home/Testimonials";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";

export const revalidate = 60;

export default async function HomePage() {
  const supabase = createSupabaseServer();
  const { data } = await supabase
    .from("projects")
    .select("*")
    .eq("featured", true)
    .eq("status", "published")
    .order("sort_order")
    .limit(3);
  const featured = (data ?? []) as Project[];
  return (
    <>
      <Hero />
      <Philosophy />
      <FeaturedProjects projects={featured} />
      <AwardsMarquee />
      <Testimonials />
    </>
  );
}
