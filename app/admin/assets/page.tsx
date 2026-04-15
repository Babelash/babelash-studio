import { createSupabaseServer } from "@/lib/supabase/server";
import { CvUploader } from "@/components/admin/CvUploader";

export const dynamic = "force-dynamic";

export default async function AdminAssets() {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("site_assets").select("*").eq("key", "cv").single();
  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Assets</h1>
      <div className="border hairline p-6">
        <div className="text-xs uppercase tracking-widest2 text-concrete mb-2">Current CV</div>
        {data ? (
          <a href={data.url} target="_blank" rel="noreferrer" className="hover:text-gold">{data.label ?? "CV"} — {data.size_bytes ?? 0} bytes</a>
        ) : <div className="text-concrete">No CV uploaded yet.</div>}
        <div className="mt-6">
          <CvUploader />
        </div>
      </div>
    </div>
  );
}