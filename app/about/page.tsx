"use client";

import Link from "next/link";
import { useLanguage } from "../components/Language";
import PhotoBanner from "../components/PhotoBanner";

const content = {
  rw: {
    eyebrow:"IBITWEREKEYE · E-KIZERE", title:"Icyizere gitangirira ku kumva no kumvwa.", intro:"Twubatse E-Kizere dufite intego yo korohereza urubyiruko rwo mu Rwanda kubona amakuru, ibikoresho n'inzira z'ubufasha mu buzima bwo mu mutwe.", heading:"Impamvu E-Kizere iriho", body:"Hari igihe umuntu aba akeneye ahantu ho gutangirira: amakuru yumvikana, umuntu umwumva, cyangwa kumenya aho yabona ubufasha. E-Kizere igamije guhuza izo nzira mu mwanya umwe woroshye gukoresha, wubaha umuntu kandi uha agaciro ubuzima bwe bwite.", values:[["01","Kubaha umuntu","Buri wese akwiriye kumvwa, kubahwa no gufatwa nk'umuntu ufite agaciro."],["02","Umutekano n'ibanga","Dushyira imbere kurinda amakuru bwite no gusobanura neza imipaka ya serivisi zacu."],["03","Kwegereza ubufasha","Duhuza abantu n'amakuru n'inzira zishobora kubafasha kugera kuri serivisi ziboneye." ]], audience:"Dushyira imbere urubyiruko, cyane cyane abakobwa n'abagore bakiri bato, ariko buri wese ashobora gukoresha amakuru n'ibikoresho bya E-Kizere.", cta:"Menya serivisi zacu"
  },
  en: {
    eyebrow:"ABOUT E-KIZERE", title:"Hope begins with listening and being heard.", intro:"We are building E-Kizere to make it easier for young people in Rwanda to find information, resources and pathways to mental health support.", heading:"Why E-Kizere exists", body:"Sometimes people need a place to begin: clear information, someone who listens, or a way to find appropriate help. E-Kizere brings these pathways together in one accessible space that respects people and values their privacy.", values:[["01","Human dignity","Everyone deserves to be heard, respected and treated with dignity."],["02","Safety and privacy","We prioritize personal information protection and clear boundaries around our services."],["03","Access to support","We connect people with information and pathways that may help them reach appropriate services."]], audience:"We prioritize young people, especially girls and young women, while making E-Kizere information and resources available to everyone.", cta:"Explore our services"
  },
  fr: {
    eyebrow:"À PROPOS D’E-KIZERE", title:"L’espoir commence par l’écoute et le fait d’être entendu.", intro:"Nous construisons E-Kizere pour faciliter l’accès des jeunes au Rwanda à des informations, des ressources et des pistes de soutien en santé mentale.", heading:"Pourquoi E-Kizere existe", body:"Parfois, il faut simplement un point de départ : des informations claires, une personne à l’écoute ou un moyen de trouver une aide adaptée. E-Kizere rassemble ces possibilités dans un espace accessible qui respecte les personnes et leur vie privée.", values:[["01","Dignité humaine","Chacun mérite d’être écouté, respecté et traité avec dignité."],["02","Sécurité et confidentialité","Nous privilégions la protection des données personnelles et la clarté des limites de nos services."],["03","Accès au soutien","Nous mettons en relation les personnes avec des informations et des pistes vers des services adaptés."]], audience:"Nous accordons une attention particulière aux jeunes, notamment aux filles et aux jeunes femmes, tout en rendant nos ressources accessibles à tous.", cta:"Découvrir nos services"
  }
};

export default function AboutPage() {
  const { lang } = useLanguage();
  const c = content[lang];
  return (
    <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#D1F4F2] via-[#F5FFFE] to-white px-5 py-16 sm:px-8 md:py-24">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#74D3CE]/20 blur-3xl"/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_.9fr]">
          <div className="animate-kizere-in"><p className="text-xs font-black uppercase tracking-[.22em] text-[#2A9D8F]">{c.eyebrow}</p><h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{c.title}</h1><p className="mt-6 max-w-xl text-lg leading-8 text-[#527078]">{c.intro}</p><Link href="/signup" className="mt-8 inline-flex rounded-full bg-[#264653] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#2A9D8F]">{lang==="rw"?"Tangira urugendo":lang==="fr"?"Commencer":"Get started"} →</Link></div>
          <PhotoBanner src="/images/services/friendship.jpg" alt="Young people sharing a supportive moment" className="animate-kizere-in"/>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className="text-xs font-black uppercase tracking-[.2em] text-[#2A9D8F]">{lang==="rw"?"INTEGO YACU":lang==="fr"?"NOTRE OBJECTIF":"OUR PURPOSE"}</p><h2 className="mt-4 text-3xl font-black leading-tight">{c.heading}</h2></div>
        <div><p className="text-base leading-8 text-[#60777D]">{c.body}</p><p className="mt-5 rounded-2xl border-l-4 border-[#2A9D8F] bg-white p-5 text-sm font-semibold leading-7 text-[#45656B] shadow-sm">{c.audience}</p></div>
      </section>
      <section className="bg-white px-5 py-16 sm:px-8"><div className="mx-auto max-w-7xl"><p className="text-xs font-black uppercase tracking-[.2em] text-[#2A9D8F]">{lang==="rw"?"AMAHAME YACU":lang==="fr"?"NOS PRINCIPES":"OUR PRINCIPLES"}</p><div className="mt-7 grid gap-4 md:grid-cols-3">{c.values.map(([n,title,body])=><article key={n} className="kizere-card p-7"><span className="text-sm font-black tracking-widest text-[#2A9D8F]">{n}</span><h3 className="mt-5 text-xl font-black">{title}</h3><p className="mt-3 text-sm leading-7 text-[#60777D]">{body}</p></article>)}</div></div></section>
      <section className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8"><h2 className="text-3xl font-black">{lang==="rw"?"Dukomeze urugendo hamwe.":lang==="fr"?"Continuons ce chemin ensemble.":"Let’s continue this journey together."}</h2><Link href="/#services" className="mt-7 inline-flex rounded-full bg-[#2A9D8F] px-7 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#264653]">{c.cta} →</Link></section>
    </main>
  );
}
