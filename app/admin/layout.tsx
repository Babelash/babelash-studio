import Link from "next/link";
import { createSupabaseServer } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/admin/SignOutButton";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="border-b hairline">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/admin" className="font-display text-lg">Babelash<span className="text-gold">.</span> Admin</Link>
          {user && (
            <nav className="flex items-center gap-6 text-xs uppercase tracking-widest2">
              <Link href="/admin" className="hover:text-gold">Dashboard</Link>
              <Link href="/admin/projects" className="hover:text-gold">Projects</Link>
              <Link href="/admin/posts" className="hover:text-gold">Journal</Link>
              <Link href="/admin/submissions" className="hover:text-gold">Inbox</Link>
              <Link href="/admin/assets" className="hover:text-gold">Assets</Link>
              <Link href="/" className="hover:text-gold">View site ↗</Link>
              <SignOutButton />
            </nav>
          )}
        </div>
      </header>
      <div className="max-w-[1400px] mx-auto px-6 py-10">{children}</div>
    </div>
  );
}
