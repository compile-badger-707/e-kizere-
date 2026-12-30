"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { LanguageSelect, useLanguage } from "./Language";

const pillarLinks = [
  { href: "/about", labels: ["Ibitwerekeye", "About", "À propos"] },
  { href: "/community", labels: ["Umuryango", "Community", "Communauté"] },
  { href: "/her", labels: ["E-Kizere HER", "E-Kizere HER", "E-Kizere HER"] },
  { href: "/companion", labels: ["Umufasha wa AI", "AI Companion", "Assistant IA"] },
  { href: "/help-map", labels: ["Ikarita y’ubufasha", "Help Map", "Carte d’aide"] },
  { href: "/professional-support", labels: ["Ubufasha bw’inzobere", "Professional Support", "Soutien professionnel"] },
  { href: "/learning", labels: ["Amasomo", "Learning Center", "Centre d’apprentissage"] },
];

export default function SiteNavigation() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [gender, setGender] = useState<"female" | "male" | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;
    const loadGender = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { if (active) { setGender(null); setIsAuthenticated(false); } return; }
        if (active) setIsAuthenticated(true);
        const { data } = await supabase.from("profiles").select("gender").eq("id", user.id).maybeSingle();
        if (active) setGender(data?.gender === "female" || data?.gender === "male" ? data.gender : null);
      } catch { if (active) { setGender(null); setIsAuthenticated(false); } }
    };
    void loadGender();
    return () => { active = false; };
  }, [pathname]);

  const visiblePillarLinks = pillarLinks.filter((item) => item.href !== "/her" || gender === "female");
  const languageIndex = lang === "en" ? 1 : lang === "fr" ? 2 : 0;

  // The dashboard has its own account header; avoid rendering a second global navbar after login.
  if (pathname === "/" || pathname === "/dashboard" || pathname.startsWith("/dashboard/")) return null;

  return (
    <header className="sticky top-0 z-50 border-b border-[#D1F4F2] bg-[#F5FFFE]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="E-Kizere home">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#D1F4F2]">
            <img src="/images/log.png" alt="" className="h-9 w-9 object-contain" />
          </span>
          <span className="text-xl font-black tracking-tight text-[#264653]">E-Kizere<span className="text-[#2A9D8F]">.</span></span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {visiblePillarLinks.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href || pathname.startsWith(item.href + "/") ? "page" : undefined}
              className={`rounded-md px-3 py-2 text-[12px] font-bold transition-colors hover:bg-[#D1F4F2] hover:text-[#176E67] ${(pathname === item.href || pathname.startsWith(item.href + "/")) ? "bg-[#D1F4F2] text-[#176E67]" : "text-[#527078]"}`}>
              {item.labels[languageIndex]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSelect />
          {isAuthenticated ? (
            <Link href="/dashboard" className="rounded-md bg-[#264653] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#2A9D8F]">
              {lang === "en" ? "Dashboard" : lang === "fr" ? "Tableau de bord" : "Dashboard"}
            </Link>
          ) : (
            <>
              <Link href="/login" className="rounded-md px-4 py-2.5 text-sm font-bold text-[#264653] transition hover:bg-[#D1F4F2]">
                {lang === "en" ? "Log in" : lang === "fr" ? "Connexion" : "Injira"}
              </Link>
              <Link href="/signup" className="rounded-md bg-[#264653] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#2A9D8F]">
                {lang === "en" ? "Get started" : lang === "fr" ? "Commencer" : "Tangira"}
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSelect />
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#D1F4F2] bg-white text-xl font-bold text-[#264653]">
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#D1F4F2] bg-white px-4 pb-5 pt-3 shadow-xl xl:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto grid max-w-7xl gap-1">
            {visiblePillarLinks.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-bold transition ${(pathname === item.href || pathname.startsWith(item.href + "/")) ? "bg-[#D1F4F2] text-[#176E67]" : "text-[#264653] hover:bg-[#F5FFFE]"}`}>
                {item.labels[languageIndex]} <span className="float-right">→</span>
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#D1F4F2] pt-3">
              {isAuthenticated ? (
                <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="col-span-2 rounded-md bg-[#264653] px-4 py-3 text-center text-sm font-bold text-white">{lang === "en" ? "Dashboard" : lang === "fr" ? "Tableau de bord" : "Dashboard"}</Link>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMenuOpen(false)} className="rounded-xl border border-[#D1F4F2] px-4 py-3 text-center text-sm font-bold text-[#264653]">{lang === "en" ? "Log in" : lang === "fr" ? "Connexion" : "Injira"}</Link>
                  <Link href="/signup" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#264653] px-4 py-3 text-center text-sm font-bold text-white">{lang === "en" ? "Sign up" : lang === "fr" ? "S’inscrire" : "Iyandikishe"}</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
