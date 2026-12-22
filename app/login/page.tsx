"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
export default function LoginPage() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.assign("/dashboard");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Kwinjira byanze. Ongera ugerageze.");
    } finally { setLoading(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-kizere-cream px-5 py-12">
    <section className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      <Link href="/" className="font-extrabold text-kizere-forest">♡ E-Kizere</Link>
      <h1 className="mt-8 text-3xl font-extrabold text-kizere-forest">Murakaza neza</h1>
      <p className="mt-2 text-gray-600">Injira muri konti yawe ya E-Kizere.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <label className="block text-sm font-semibold text-gray-700">Email
          <input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-kizere-green" />
        </label>
        <label className="block text-sm font-semibold text-gray-700">Ijambo ry'ibanga
          <input required type="password" autoComplete="current-password" suppressHydrationWarning value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-kizere-green" />
        </label>
        {message && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p>}
        <button disabled={loading} className="w-full rounded-xl bg-kizere-forest px-5 py-3 font-bold text-white disabled:opacity-60">{loading ? "Turimo kwinjiza..." : "Injira"}</button>
      </form>
      <p className="mt-6 text-sm text-gray-600">Nta konti ufite? <Link className="font-bold text-kizere-green underline" href="/signup">Iyandikishe</Link></p>
    </section>
  </main>;
}
