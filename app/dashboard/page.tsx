import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/components/sign-out-button";
export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const displayName = user.user_metadata?.full_name || user.email || "Umunyamuryango";
  return <main className="min-h-screen bg-kizere-cream">
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere</Link><SignOutButton />
      </div>
    </header>
    <section className="mx-auto max-w-5xl px-5 py-14">
      <p className="text-sm font-bold uppercase tracking-widest text-kizere-green">Dashboard</p>
      <h1 className="mt-3 text-3xl font-extrabold text-kizere-forest">Muraho, {displayName}!</h1>
      <p className="mt-3 max-w-2xl leading-7 text-gray-600">Konti yawe ya E-Kizere irakora. Ubu turimo kubaka ibindi bice by'urubuga.</p>
      <div className="mt-9 rounded-2xl border border-kizere-mint bg-white p-6">
        <h2 className="text-xl font-bold text-kizere-forest">Aho tugeze</h2>
        <p className="mt-2 text-gray-600">Kwiyandikisha no kwinjira ni byo biri gutegurwa muri iki cyiciro. Community, ikarita y'ubufasha n'izindi serivisi bizongerwamo nyuma.</p>
      </div>
    </section>
  </main>;
}
