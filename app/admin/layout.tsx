import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Admin access is granted only to addresses explicitly listed in a server-side secret.
  const allowedAdmins = (process.env.EKIZERE_ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
  const email = user.email?.toLowerCase();

  if (!email || allowedAdmins.length === 0 || !allowedAdmins.includes(email)) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-kizere-cream px-5 py-12">
        <section className="w-full max-w-lg rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-widest text-kizere-green">E-Kizere Admin</p>
          <h1 className="mt-3 text-2xl font-extrabold text-kizere-forest">Ubu ntabwo wemerewe kwinjira hano.</h1>
          <p className="mt-3 leading-7 text-gray-600">Admin access irinzwe. Konti yawe igomba kubanza gushyirwa muri server-side environment variable EKIZERE_ADMIN_EMAILS n'umuyobozi wa project.</p>
          <a href="/dashboard" className="mt-6 inline-block rounded-xl bg-kizere-forest px-5 py-3 font-bold text-white">Subira kuri dashboard</a>
        </section>
      </main>
    );
  }

  return children;
}
