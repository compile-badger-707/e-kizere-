"use client";

import Link from "next/link";
import { useLanguage } from "./components/Language";

export default function NotFound() {
  const { lang } = useLanguage();
  const copy = {
    rw: { label: "URUPAPURO NTIRUBONETSE", title: "Iyi nzira ntibonetse.", body: "Urupapuro ushaka rushobora kuba rwarimuwe cyangwa ntirubaho. Reka tugufashe gusubira ahantu heza.", home: "Subira ku ntangiriro", help: "Shaka ubufasha" },
    en: { label: "PAGE NOT FOUND", title: "This path could not be found.", body: "The page may have moved or may no longer exist. Let's help you find your way back.", home: "Back to home", help: "Find support" },
    fr: { label: "PAGE INTROUVABLE", title: "Cette page est introuvable.", body: "La page a peut-être été déplacée ou n’existe plus. Nous allons vous aider à retrouver votre chemin.", home: "Retour à l’accueil", help: "Trouver du soutien" }
  }[lang];
  return (
    <main className="relative grid min-h-[75vh] place-items-center overflow-hidden bg-gradient-to-br from-[#D1F4F2] via-[#F5FFFE] to-white px-5 py-16 text-center text-[#264653]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#74D3CE]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#2A9D8F]/10 blur-3xl" />
      <section className="relative mx-auto max-w-xl animate-kizere-in">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] bg-white text-5xl shadow-xl shadow-[#264653]/10 ring-1 ring-[#D1F4F2]">♡</div>
        <p className="mt-8 text-xs font-black tracking-[.22em] text-[#2A9D8F]">{copy.label}</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">404 · {copy.title}</h1>
        <p className="mt-5 text-base leading-8 text-[#60777D]">{copy.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-xl bg-[#264653] px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#2A9D8F]">{copy.home}</Link>
          <Link href="/help-map" className="rounded-xl border border-[#2A9D8F] bg-white px-6 py-3 font-bold text-[#264653] transition hover:bg-[#D1F4F2]">{copy.help}</Link>
        </div>
      </section>
    </main>
  );
}
