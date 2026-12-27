"use client";

import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";
import CommunityFeed from "./CommunityFeed";
import { useLanguage } from "../components/Language";

const principles = [
  {
    title: ["Kubahana", "Respect", "Respect"],
    body: [
      "Buri muntu agira agaciro. Irinde gusebanya, guca imanza, gutoteza cyangwa guhatira undi kuvuga ibyo atiteguye.",
      "Every person has dignity. Avoid insults, judgement, bullying or pressuring anyone to share what they are not ready to discuss.",
      "Chaque personne a de la valeur. Évitez les insultes, les jugements, le harcèlement ou toute pression à se confier."
    ]
  },
  {
    title: ["Kurinda ibanga", "Protect privacy", "Protéger la confidentialité"],
    body: [
      "Ntugasangize amazina, telefone, aderesi, amafoto cyangwa ibindi biranga umuntu utabanje kubiherwa uburenganzira.",
      "Do not share names, phone numbers, addresses, photos or other identifying information without permission.",
      "Ne partagez pas de noms, numéros, adresses, photos ou autres informations identifiantes sans autorisation."
    ]
  },
  {
    title: ["Kumva mbere yo gutanga inama", "Listen before advising", "Écouter avant de conseiller"],
    body: [
      "Tega amatwi, koresha amagambo yubaka kandi wibuke ko ubunararibonye bwawe butaba igisubizo kuri buri wese.",
      "Listen carefully, use supportive language and remember that your experience may not be the answer for everyone.",
      "Écoutez attentivement, utilisez des mots encourageants et rappelez-vous que votre expérience n’est pas forcément une réponse pour tous."
    ]
  },
  {
    title: ["Kumenya igihe hakenewe inzobere", "Know when professional help is needed", "Savoir quand un professionnel est nécessaire"],
    body: [
      "Iyo ikibazo kirenze ubushobozi bw'ikiganiro gisanzwe, shishikariza umuntu kwegera inzobere cyangwa serivisi z'ubutabazi.",
      "When a concern needs more than peer support, encourage the person to contact a qualified professional or emergency service.",
      "Lorsqu’une situation dépasse l’entraide entre membres, encouragez la personne à contacter un professionnel qualifié ou les services d’urgence."
    ]
  }
];

export default function CommunityPage() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5FFFE] text-[#264653]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#D1F4F2] via-[#F5FFFE] to-white px-5 py-16 md:py-24">
        <div className="relative mx-auto max-w-6xl animate-kizere-in">
          <p className="text-sm font-extrabold uppercase tracking-widest text-[#2A9D8F]">{t("Inkingi ya mbere · E-Kizere", "First pillar · E-Kizere", "Premier pilier · E-Kizere")}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">E-Kizere Community</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#45656B] md:text-xl">{t("Umuryango ushingiye ku kumva, kubahana no gufashanya. Dushyira imbere ibiganiro byubaka, umutekano n'icyubahiro cya buri muntu.", "A community built on listening, respect and mutual support. We put constructive conversations, safety and every person's dignity first.", "Une communauté fondée sur l’écoute, le respect et l’entraide. Nous privilégions les échanges constructifs, la sécurité et la dignité de chacun.")}</p>
          <PhotoBanner className="mt-8" src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85" alt={t("Itsinda ry'inshuti riri kumwe", "A group of friends spending time together", "Un groupe d’amis réunis")} credit="Unsplash" creditHref="https://unsplash.com/license" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#2A9D8F]">{t("Amahame yacu", "Our principles", "Nos principes")}</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">{t("Umuryango utekanye utangirira ku muntu wese.", "A safe community starts with every one of us.", "Une communauté sûre commence avec chacun de nous.")}</h2>
          <p className="mt-3 leading-7 text-[#60777D]">{t("Izi ni intambwe zoroshye zidufasha kubaka ahantu buri wese yumvwa kandi yubashywe.", "These simple principles help us create a space where everyone is heard and respected.", "Ces principes simples nous aident à créer un espace où chacun est écouté et respecté.")}</p>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {principles.map((item, index) => (
            <article key={item.title[0]} className="kizere-card rounded-2xl border border-[#D1F4F2] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg md:p-7">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#D1F4F2] text-sm font-black text-[#176E67]">0{index + 1}</span>
              <h3 className="mt-4 text-lg font-extrabold">{item.title[lang === "en" ? 1 : lang === "fr" ? 2 : 0]}</h3>
              <p className="mt-3 leading-7 text-[#60777D]">{item.body[lang === "en" ? 1 : lang === "fr" ? 2 : 0]}</p>
            </article>
          ))}
        </div>

        <CommunityFeed />

        <div className="kizere-glass mt-12 rounded-3xl bg-[#264653] p-7 text-white shadow-xl md:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#74D3CE]">{t("Nturi wenyine", "You are not alone", "Vous n’êtes pas seul")}</p>
          <h2 className="mt-2 text-2xl font-black">{t("Hari intambwe ushobora gutera uyu munsi.", "There is a step you can take today.", "Vous pouvez faire un premier pas aujourd’hui.")}</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#D1F4F2]">{t("Niba ukeneye kuvuga ku kibazo kigukomereye, ushobora gusoma amakuru ya E-Kizere HER, kuganira na AI Companion cyangwa gushaka ikigo cy'ubufasha kiri hafi yawe.", "If something is weighing on you, explore E-Kizere HER, use the AI Companion or look for a support facility near you.", "Si quelque chose vous pèse, découvrez E-Kizere HER, utilisez l’assistant IA ou recherchez un établissement de soutien près de chez vous.")}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/her" className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#264653] transition hover:-translate-y-0.5 hover:bg-[#D1F4F2]">E-Kizere HER</Link>
            <Link href="/companion" className="rounded-xl border border-white/50 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">AI Companion</Link>
            <Link href="/help-map" className="rounded-xl border border-white/50 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">Help Map</Link>
          </div>
        </div>
        <p className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">{t("Ku mutekano w'abakoresha, ntugasangize amakuru akuranga mu ruhame. Niba hari umuntu uri mu kaga ako kanya, ntutegereze igisubizo kuri uru rubuga; hamagara inzego zibifitiye ububasha cyangwa umuntu wizeye.", "For everyone's safety, do not share identifying information publicly. If someone is in immediate danger, do not wait for a reply here; contact local emergency services or a trusted person.", "Pour la sécurité de tous, ne partagez pas publiquement d’informations permettant de vous identifier. En cas de danger immédiat, n’attendez pas de réponse ici ; contactez les services d’urgence ou une personne de confiance.")}</p>
      </section>
    </main>
  );
}
