import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://babelash.studio";
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const [{ data: projects }, { data: posts }] = await Promise.all([
    supabase.from("projects").select("slug,updated_at").eq("status", "published"),
    supabase.from("blog_posts").select("slug,updated_at").eq("status", "published"),
  ]);
  const base = ["", "/portfolio", "/about", "/services", "/contact", "/journal"].map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: new Date(),
  }));
  return [
    ...base,
    ...(projects ?? []).map((p) => ({ url: `${siteUrl}/portfolio/${p.slug}`, lastModified: new Date(p.updated_at) })),
    ...(posts ?? []).map((p) => ({ url: `${siteUrl}/journal/${p.slug}`, lastModified: new Date(p.updated_at) })),
  ];
}