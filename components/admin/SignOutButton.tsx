"use client";
import { createSupabaseBrowser } from "@/lib/supabase/browser";
import { useRouter } from "next/navigation";

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => { await createSupabaseBrowser().auth.signOut(); router.push("/admin/login"); router.refresh(); }}
      className="hover:text-gold"
    >
      Sign out
    </button>
  );
}
