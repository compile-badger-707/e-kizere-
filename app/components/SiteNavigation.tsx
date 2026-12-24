"use client";

import Link from "next/link";
import { LanguageSelect, useLanguage } from "./Language";
import { usePathname } from "next/navigation";

const pillarLinks = [
  { label: "E-Kizere Community", href: "/community" },
  { label: "E-Kizere HER", href: "/her" },
  { label: "AI Companion", href: "/companion" },
  { label: "Help Map", href: "/help-map" },
  { label: "Professional Support", href: "/professional-support" },
  { label: "Learning Center", href: "/learning" },
];

export default function SiteNavigation() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const labels = lang === "en" ? ["E-Kizere Community","E-Kizere HER","AI Companion","Help Map","Professional Support","Learning Center"] : lang === "fr" ? ["Communauté E-Kizere","E-Kizere HER","Assistant IA","Carte d’aide","Soutien professionnel","Centre d’apprentissage"] : ["E-Kizere Community","E-Kizere HER","AI Companion","Ikarita y’ubufasha","Ubufasha bw’inzobere","Amasomo"];

  // Homepage already has its own full navigation.
  if (pathname === "/") return null;

  return (
    <header className="sticky top-0 z-50 border-b border-[#D1F4F2] bg-[#F5FFFE]/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0 text-xl font-black tracking-tight text-[#264653]">
          <span className="mr-2 inline-grid h-9 w-9 place-items-center rounded-xl bg-[#2A9D8F] text-white">♡</span>
          E-Kizere
        </Link>

        <div className="flex items-center gap-2"><LanguageSelect /></div>
        <nav className="hidden items-center gap-3 overflow-x-auto whitespace-nowrap xl:flex">
          {pillarLinks.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-sm font-bold transition hover:text-[#2A9D8F] ${pathname === item.href ? "text-[#2A9D8F]" : "text-[#264653]"}`}
            >
              {labels[i]}
            </Link>
          ))}
        </nav>

        <details className="relative xl:hidden">
          <summary className="cursor-pointer list-none rounded-xl border border-[#2A9D8F] px-4 py-2 text-sm font-bold text-[#264653]">
            {lang === "fr" ? "Services" : lang === "en" ? "Services" : "Serivisi"} ▾
          </summary>
          <nav className="absolute right-0 mt-2 grid min-w-60 gap-1 rounded-2xl border border-[#D1F4F2] bg-white p-2 shadow-xl">
            {pillarLinks.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-xl px-3 py-3 text-sm font-bold hover:bg-[#D1F4F2] ${pathname === item.href ? "bg-[#D1F4F2] text-[#264653]" : "text-[#264653]"}`}
              >
                {labels[i]} →
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
