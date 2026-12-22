"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
export default function SignupPage() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { display_name: name, full_name: name }, emailRedirectTo: window.location.origin + "/auth/confirm" }
      });
      if (error) throw error;
      setMessage("Turakoze! Reba muri email yawe ukande ku murongo wo kwemeza konti.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Kwiyandikisha byanze. Ongera ugerageze.");
    } finally { setLoading(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-kizere-cream px-5 py-12">
    <section className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      <Link href="/" className="font-extrabold text-kizere-forest">♡ E-Kizere</Link>
      <h1 className="mt-8 text-3xl font-extrabold text-kizere-forest">Fungura konti</h1>
      <p className="mt-2 text-gray-600">Tangira urugendo rwawe na E-Kizere.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <label className="block text-sm font-semibold text-gray-700">Amazina
          <input required minLength={2} value={name} onChange={e=>setName(e.target.value)} autoComplete="name" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-kizere-green" />
        </label>
        <label className="block text-sm font-semibold text-gray-700">Email
          <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-kizere-green" />
        </label>
        <label className="block text-sm font-semibold text-gray-700">Ijambo ry'ibanga (nibura inyuguti 8)
          <input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password" suppressHydrationWarning className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-kizere-green" />
        </label>
        {message && <p role="status" className="rounded-lg bg-kizere-mint p-3 text-sm text-kizere-forest">{message}</p>}
        <button disabled={loading} className="w-full rounded-xl bg-kizere-forest px-5 py-3 font-bold text-white disabled:opacity-60">{loading ? "Turimo kubika..." : "Iyandikishe"}</button>
      </form>
      <p className="mt-6 text-sm text-gray-600">Usanzwe ufite konti? <Link className="font-bold text-kizere-green underline" href="/login">Injira</Link></p>
    </section>
  </main>;
}
