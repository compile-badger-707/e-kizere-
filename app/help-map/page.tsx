"use client";

import Link from "next/link";
import RwandaFacilitiesMap from "./RwandaFacilitiesMap";
import { useLanguage } from "../components/Language";

const supportLines = [
  {
    name: "RIB — Rwanda Investigation Bureau",
    detail: ["Gutanga amakuru ku byaha n'ihohoterwa. 3512 ku ihohoterwa rishingiye ku gitsina; 116 ku ihohoterwa rikorerwa abana; 166 ku gutabaza no gutanga amakuru.", "Report crimes and violence. Call 3512 for gender-based violence, 116 for child abuse, or 166 for emergencies and crime reports.", "Signalez les crimes et les violences. Appelez le 3512 pour les violences basées sur le genre, le 116 pour la maltraitance des enfants ou le 166 pour les urgences et les signalements."],
    phone: "3512",
    website: "https://www.rib.gov.rw/contact-us",
  },
  {
    name: "Isange One Stop Centre — Rutongo District Hospital",
    detail: ["Ubufasha ku bahuye n'ihohoterwa, harimo ubuvuzi n'ubufasha bwo mu mitekerereze. Hamagara mbere wemeze amasaha n'uko serivisi itangwa.", "Support for survivors of violence, including healthcare and psychosocial support. Call ahead to confirm opening hours and available services.", "Soutien aux survivantes et survivants de violences, y compris les soins et le soutien psychosocial. Appelez avant de vous déplacer pour confirmer les horaires et services disponibles."],
    phone: "+250781730987",
    website: "https://www.rutongohospital.gov.rw/",
  },
  {
    name: "MIGEPROF",
    detail: ["Amakuru ajyanye n'uburinganire, umuryango n'uburenganzira bw'abana. Hamagara mbere yo kujyayo.", "Information on gender equality, families and children’s rights. Call before visiting.", "Informations sur l’égalité des genres, la famille et les droits de l’enfant. Appelez avant de vous rendre sur place."],
    phone: "9059",
    website: "https://www.migeprof.gov.rw/about",
  },
];

export default function HelpMapPage() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  return (
    <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
      <section className="bg-[#264653] px-5 py-12 text-[#F5FFFE] md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-flex items-center gap-2 border border-[#74D3CE]/60 px-4 py-2 text-sm font-bold text-[#74D3CE]">
              <span className="h-2 w-2 rounded-full bg-[#2A9D8F]" /> E-Kizere · Help Map
            </span>
            <h1 className="mt-6 max-w-xl text-4xl font-black leading-[1.08] tracking-tight text-[#264653] md:text-6xl">{t("Ubufasha buri hafi yawe.", "Support close to you.", "Un soutien près de chez vous.")}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#D1F4F2]">{t("Shakisha ibitaro n'ahandi hatangirwa ubufasha mu Rwanda. Reba aho biherereye ku ikarita, umenye amakuru y'ibanze, maze uhitemo aho wahera.", "Find hospitals and support services across Rwanda. See their locations on the map, review basic information and choose where to start.", "Trouvez des hôpitaux et des services de soutien au Rwanda. Consultez leur emplacement sur la carte, découvrez les informations essentielles et choisissez par où commencer.")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ikarita" className="inline-flex items-center bg-[#74D3CE] px-5 py-3.5 font-bold text-[#173943] transition hover:bg-white">{t("Shakisha ku ikarita", "Explore the map", "Explorer la carte")} <span className="ml-2">↓</span></a>
              <a href="https://www.moh.gov.rw/affiliates-teaching-hospitals/hospitals" target="_blank" rel="noopener noreferrer" className="inline-flex items-center border border-white/40 px-5 py-3.5 font-bold text-white transition hover:bg-white/10">{t("Ibitaro byemewe ↗", "Official hospitals ↗", "Hôpitaux officiels ↗")}</a>
            </div>
            <p className="mt-5 text-xs font-medium leading-5 text-[#D1F4F2]/80">{t("Ikarita ikoresha amakuru y'ibigo by'ubuzima n'amasoko ya Leta; hamagara ikigo mbere yo kugisura wemeze serivisi zihari.", "The map uses health-facility and government data. Contact a facility before visiting to confirm available services.", "La carte utilise les données des établissements de santé et des sources gouvernementales. Contactez l’établissement avant votre visite pour confirmer les services disponibles.")}</p>
          </div>
          <div className="overflow-hidden border border-white/20">
              <img src="/images/services/help-map.jpg" alt={t("Umujyi wa Kigali mu Rwanda", "Kigali city in Rwanda", "La ville de Kigali au Rwanda")} className="h-[220px] w-full object-cover sm:h-[260px] lg:h-[300px]" />
              <div className="flex items-center justify-between gap-4 bg-[#173943] px-5 py-4 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D1F4F2]">Rwanda</p>
                  <p className="mt-1 text-2xl font-black">{t("Kigali n'igihugu cyose", "Kigali and across Rwanda", "Kigali et tout le Rwanda")}</p>
                </div>
                <span className="border border-white/30 px-3 py-2 text-xs font-semibold">{t("Shaka ubufasha", "Find support", "Trouver du soutien")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <div className="mb-8 border-l-4 border-amber-500 bg-amber-50 p-5">
          <h2 className="font-extrabold text-amber-950">{t("Ukeneye ubufasha bwihutirwa?", "Need urgent help?", "Besoin d’une aide urgente ?")}</h2>
          <p className="mt-2 text-sm leading-6 text-amber-950">{t("Niba uri mu kaga ako kanya, jya ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa inzego z'ubutabazi. Ku ihohoterwa rishingiye ku gitsina hamagara RIB kuri 3512; ku ihohoterwa rikorerwa abana hamagara 116.", "If you are in immediate danger, move somewhere safe if possible and contact someone you trust or emergency services. For gender-based violence, call RIB on 3512; for child abuse, call 116.", "En cas de danger immédiat, mettez-vous en sécurité si possible et contactez une personne de confiance ou les services d’urgence. Pour les violences basées sur le genre, appelez le 3512 ; pour la maltraitance des enfants, le 116.")}</p>
          <div className="mt-3 flex flex-wrap gap-2"><a href="tel:3512" className="rounded-lg bg-amber-950 px-4 py-2 text-sm font-bold text-white">{t("Hamagara 3512", "Call 3512", "Appeler le 3512")}</a><a href="tel:116" className="rounded-lg border border-amber-950 px-4 py-2 text-sm font-bold text-amber-950">{t("Hamagara 116", "Call 116", "Appeler le 116")}</a></div>
        </div>

        <section id="ikarita" className="scroll-mt-24 overflow-hidden border border-[#D1F4F2] bg-white">
          <div className="border-b border-[#D1F4F2] bg-white p-5 sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">{t("Ikarita y'u Rwanda", "Rwanda map", "Carte du Rwanda")}</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">{t("Shaka ubufasha bwa mental health mu Rwanda", "Find mental health support in Rwanda", "Trouver un soutien en santé mentale au Rwanda")}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">{t("Ikarita ihuza ibitaro by'Akarere, ibigo by'icyitegererezo, ibigo byihariye bya mental health n'ibigo nderabuzima. Shakisha izina, hitamo Akarere cyangwa ubwoko bw'ikigo, hanyuma ukande ku kadomo urebe aho giherereye n'icyerekezo.", "The map brings together district hospitals, referral facilities, specialist mental health facilities and health centres. Search by name, choose a district or facility type, then select a marker to view its location and directions.", "La carte rassemble les hôpitaux de district, les établissements de référence, les structures spécialisées en santé mentale et les centres de santé. Recherchez un nom, choisissez un district ou un type d’établissement, puis sélectionnez un repère pour voir son emplacement et l’itinéraire.")}</p>
          </div>
          <div className="p-4 sm:p-6"><RwandaFacilitiesMap /></div>
          <div className="border-t border-[#D1F4F2] bg-[#F5FFFE] p-4 text-xs leading-5 text-gray-600">{t("Inkomoko :", "Sources:", "Sources :")} <a className="font-bold underline" href="https://facilities.moh.gov.rw/facilities" target="_blank" rel="noopener noreferrer">Rwanda Master Health Facility Registry</a>, <a className="font-bold underline" href="https://www.rbc.gov.rw/locate-our-services" target="_blank" rel="noopener noreferrer">RBC — Locate our services</a> {t("na", "and", "et")} Rwanda Health Facilities GIS. {t("Amakuru y'ubwoko bwa serivisi ashobora guhinduka; hamagara ikigo mbere yo kugisura.", "Service information may change; contact the facility before visiting.", "Les informations sur les services peuvent changer ; contactez l’établissement avant votre visite.")}</div>
        </section>

        <details className="mt-8 border border-[#D1F4F2] bg-white p-4">
          <summary className="cursor-pointer list-none font-extrabold text-[#264653]">{t("Imiyoboro y'ubufasha — Aho wahera usaba ubufasha", "Support contacts — Where to start", "Contacts utiles — Par où commencer") } <span className="float-right text-[#2A9D8F]">+</span></summary>
          <section className="mt-5">
          <div className="mb-5"><p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">{t("Imiyoboro y'ubufasha", "Support contacts", "Contacts utiles")}</p><h2 className="mt-2 text-2xl font-black">{t("Aho wahera usaba ubufasha", "Where to start for support", "Par où commencer pour obtenir de l’aide")}</h2></div>
          <div className="grid gap-4 lg:grid-cols-3">
            {supportLines.map((item) => (
              <article key={item.name} className="border-t-2 border-[#74D3CE] bg-white p-6 transition-colors hover:bg-[#F5FFFE]">
                <h3 className="text-lg font-extrabold">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{t(item.detail[0], item.detail[1], item.detail[2])}</p>
                <a href={`tel:${item.phone}`} className="mt-5 inline-flex rounded-xl bg-[#264653] px-4 py-2.5 text-sm font-bold text-white">{t("Hamagara", "Call", "Appeler")} {item.phone}</a>
                <a href={item.website} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm font-bold text-[#2A9D8F] underline">{t("Urubuga rwemewe ↗", "Official website ↗", "Site officiel ↗")}</a>
              </article>
            ))}
          </div>
          </section>
        </details>

        <div className="mt-9 border-l-4 border-[#2A9D8F] bg-white p-5 text-sm leading-6 text-gray-600">
          <strong className="text-[#264653]">{t("Icyitonderwa:", "Important:", "Remarque :")}</strong> {t("Amakuru y'ibigo ashobora guhinduka. Hamagara ikigo mbere yo kujyayo kugira ngo wemeze aho giherereye, amasaha n'ubwoko bwa serivisi gitanga. Kugaragara ku ikarita ntibivuze ko ikigo gifitanye ubufatanye na E-Kizere.", "Facility information may change. Contact each facility before visiting to confirm its location, hours and services. Appearing on the map does not mean the facility partners with E-Kizere.", "Les informations sur les établissements peuvent changer. Contactez chaque établissement avant votre visite pour confirmer son emplacement, ses horaires et ses services. Sa présence sur la carte ne signifie pas qu’il est partenaire d’E-Kizere.")}
        </div>
        <div className="mt-8"><Link href="/her" className="font-bold text-[#2A9D8F] underline">{t("Reba E-Kizere HER n'andi makuru y'ubufasha →", "Explore E-Kizere HER and more support information →", "Découvrir E-Kizere HER et d’autres informations de soutien →")}</Link></div>
      </section>
    </main>
  );
}
