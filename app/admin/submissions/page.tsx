import { createSupabaseServer } from "@/lib/supabase/server";
import type { ContactSubmission } from "@/lib/types";
import { SubmissionRow } from "@/components/admin/SubmissionRow";

export const dynamic = "force-dynamic";

export default async function Submissions() {
  const supabase = createSupabaseServer();
  const { data } = await supabase.from("contact_submissions").select("*").order("created_at", { ascending: false });
  const rows = (data ?? []) as ContactSubmission[];
  return (
    <div>
      <h1 className="font-display text-3xl mb-8">Inbox</h1>
      <div className="border hairline">
        {rows.map((r) => <SubmissionRow key={r.id} row={r} />)}
        {rows.length === 0 && <div className="p-6 text-concrete">No messages yet.</div>}
      </div>
    </div>
  );
}
