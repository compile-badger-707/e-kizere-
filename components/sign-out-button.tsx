"use client";
import { createClient } from "@/lib/supabase/client";
export default function SignOutButton() {
  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.assign("/");
  }
  return <button onClick={signOut} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-bold text-kizere-forest">Sohoka</button>;
}
