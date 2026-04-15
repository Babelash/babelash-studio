import { notFound } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase/server";
import type { Project } from "@/lib/types";
import { ProjectEditor } from "@/components/admin/ProjectEditor";

export const dynamic = "force-dynamic";

export default async function EditProject({ params }: { params: { id: string } }) {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("projects").select("*").eq("id", params.id).single();
  if (!data) notFound();
  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Edit · {data.title}</h1>
      <ProjectEditor initial={data as Project} />
    </div>
  );
}