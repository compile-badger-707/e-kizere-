"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";

type SupportPlace = {
  name: string;
  type: string;
  district: string;
  province: string;
  address: string;
  description: string;
  phone?: string;
  hours: string;
  audience: string;
  source: string;
  sourceLabel: string;
};

const places: SupportPlace[] = [
  {
    name: "Isange One Stop Centre – Rutongo District Hospital",
    type: "Isange One Stop Centre",
    district: "Rulindo",
    province: "Intara y'Amajyaruguru",
    address: "Ngoma Sector, Rulindo District",
    description: "Ikigo gitanga ubufasha ku bahuye n'ihohoterwa rishingiye ku gitsina. Serivisi zivugwa ku rubuga rw'ibitaro zirimo kwakira no gusuzuma, ubufasha bwo mu mitekerereze, ubuvuzi no gufasha mu gukurikirana ibibazo mu nzego zibishinzwe.",
    phone: "+250 781 730 987",
    hours: "Ku rubuga rw'ibitaro handitse ko serivisi za Isange kuri iki kigo zitangwa kuva kuwa Mbere kugeza kuwa Gatanu, 07:00–17:00; zifunga ku minsi mikuru. Banza uhamagare wemeze.",
    audience: "Abagore, abagabo n'abana bahuye n'ihohoterwa.",
    source: "https://www.rutongohospital.gov.rw/1/services/clinical-service/isange-one-stop-center",
    sourceLabel: "Urubuga rwa Rutongo District Hospital"
  },
  {
    name: "Rwanda Investigation Bureau (RIB)",
    type: "Urwego rwa Leta · gutanga amakuru no gutabaza",
    district: "Kigali",
    province: "Umujyi wa Kigali",
    address: "KN5 Rd, Kamukina, Kigali",
    description: "RIB yakira amakuru ajyanye n'ibyaha. Nimero 3512 ikoreshwa mu gutanga amakuru ku ihohoterwa rikorerwa mu rugo n'ihohoterwa rishingiye ku gitsina; 116 ni iyo gutanga amakuru ku ihohoterwa rikorerwa abana; 166 ni umurongo w'ubutabazi no gutanga amakuru ku byaha.",
    phone: "166 · 3512 · 116 · 3029",
    hours: "RIB ivuga ko imirongo y'ubutabazi iboneka amasaha 24/7; amasaha y'ibiro ni kuwa Mbere–Kuwa Gatanu, 08:00–17:00.",
    audience: "Abantu bose; hitamo umurongo ujyanye n'ikibazo.",
    source: "https://www.rib.gov.rw/contact-us",
    sourceLabel: "Urubuga rwa RIB"
  },
  {
    name: "Ministry of Gender and Family Promotion (MIGEPROF)",
    type: "Urwego rwa Leta · uburinganire n'uburenganzira bw'umuryango",
    district: "Kigali",
    province: "Umujyi wa Kigali",
    address: "A & P Building, Floor 2, KG 7 Ave, Kigali",
    description: "Urwego rwa Leta rushinzwe guhuza ibikorwa bya politiki n'ingamba bijyanye n'uburinganire, umuryango n'uburenganzira bw'abana. Si ikigo cy'ubuvuzi cyangwa serivisi y'ubutabazi bwihuse.",
    phone: "9059",
    hours: "Amasaha yo kwakira abantu ntasobanuwe kuri paji y'amakuru yakoreshejwe; hamagara mbere yo kujyayo.",
    audience: "Abashaka amakuru ajyanye n'uburinganire, umuryango n'uburenganzira bw'abana.",
    source: "https://www.migeprof.gov.rw/about",
    sourceLabel: "Urubuga rwa MIGEPROF"
  }
];

const regions = ["Akarere kose", "Rulindo", "Kigali"] as const;

export default function HelpMapPage() {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState<(typeof regions)[number]>("Akarere kose");

  const filteredPlaces = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return places.filter((place) => {
      const matchesDistrict = district === "Akarere kose" || place.district === district;
      const text = [place.name, place.type, place.district, place.province, place.address, place.description].join(" ").toLocaleLowerCase();
      return matchesDistrict && (!term || text.includes(term));
    });
  }, [query, district]);

  return (
    <main className="min-h-screen bg-kizere-cream">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere</Link>
          <Link href="/" className="text-sm font-bold text-kizere-green">← Ahabanza</Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-kizere-cream to-kizere-mint px-5 py-14 md:py-18">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-center">
          <div>
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">E-Kizere · Inkingi ya kane</span>
          <div className="mt-6 text-5xl" aria-hidden="true">📍</div>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-kizere-forest md:text-5xl">Shaka ahantu hatanga ubufasha</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-700">Help Map igamije gufasha abantu kubona ibigo n'inzego zizewe mu Rwanda. Dutangira n'ahantu dushobora kwerekana amakuru yabyo n'aho aherereye; urutonde ruracyagurwa kandi rugenzurwa.</p>
          <span className="mt-6 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">Prototype · Ahantu 3 by'ibanze</span>
          </div>
          <PhotoBanner
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop"
            alt="Inyubako y'ibitaro bya Rutongo mu karere ka Rulindo"
            credit="Unsplash (ifoto rusange y'ubuvuzi)"
            creditHref="https://unsplash.com/license"
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-extrabold text-amber-950">Niba uri mu kaga ako kanya</h2>
          <p className="mt-2 text-sm leading-6 text-amber-950">Ntutegereze E-Kizere. Shaka ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa uhamagare inzego z'ubutabazi. Ku bibazo by'ihohoterwa, ushobora guhamagara RIB kuri 3512; ku ihohoterwa rikorerwa abana, 116. Reba niba umurongo ukora mu gace urimo.</p>
          <a href="tel:3512" className="mt-3 inline-flex rounded-xl bg-kizere-forest px-4 py-2 text-sm font-bold text-white">Hamagara 3512</a>
        </div>

        <section className="mt-10 overflow-hidden rounded-3xl border border-[#D1F4F2] bg-white shadow-sm">
          <div className="border-b border-[#D1F4F2] bg-[#F5FFFE] p-5 sm:p-6">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">Ikarita y'u Rwanda</p>
            <h2 className="mt-2 text-2xl font-black text-[#264653]">Reba u Rwanda n'aho ubufasha bushobora kuboneka</h2>
            <p className="mt-2 text-sm leading-6 text-[#264653]">Iyi ni ikarita nyayo ya OpenStreetMap igaragaza u Rwanda n'uturere turukikije. Ahantu E-Kizere imaze gushyira ku rutonde turayerekana hasi; kanda kuri “Reba aho giherereye” kugira ngo ufungure aho hantu kuri map.</p>
          </div>
          <iframe title="Ikarita y'u Rwanda kuri OpenStreetMap" src="https://www.openstreetmap.org/export/embed.html?bbox=28.8%2C-2.9%2C30.9%2C-1.0&layer=mapnik" className="h-[360px] w-full border-0 sm:h-[480px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <span className="text-gray-600">Ikarita y'ibanze: OpenStreetMap. Ntabwo ari urutonde rw'ibigo byose byemejwe.</span>
            <a href="https://www.openstreetmap.org/#map=8/-1.9403/29.8739" target="_blank" rel="noopener noreferrer" className="font-bold text-[#2A9D8F] underline">Fungura ikarita yose ↗</a>
          </div>
        </section>

        <div className="mt-10">
          <h2 className="text-2xl font-extrabold text-kizere-forest">Ibigo n'inzego biri ku rutonde</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">Shakisha izina, akarere cyangwa ubwoko bwa serivisi. Kanda ku murongo w'ikigo urebe amakuru yacyo y'umwimerere.</p>
          <label htmlFor="help-map-search" className="mt-6 block text-sm font-bold text-kizere-forest">Shakisha ahantu cyangwa serivisi</label>
          <input id="help-map-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Urugero: Rulindo, ihohoterwa, RIB..." className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-kizere-green focus:ring-2 focus:ring-kizere-mint" />
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Hitamo akarere">
            {regions.map((item) => (
              <button key={item} type="button" onClick={() => setDistrict(item)} aria-pressed={district === item} className={`rounded-full px-4 py-2 text-sm font-bold ${district === item ? "bg-kizere-forest text-white" : "border border-gray-300 bg-white text-kizere-forest"}`}>
                {item}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-gray-500" aria-live="polite">Habonetse ahantu {filteredPlaces.length}.</p>

          <div className="mt-5 grid gap-5">
            {filteredPlaces.map((place) => (
              <article key={place.name} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wide text-kizere-green">{place.type}</span>
                    <h3 className="mt-2 text-xl font-extrabold text-kizere-forest">{place.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-gray-600">{place.district} · {place.province}</p>
                  </div>
                  <span className="rounded-full bg-kizere-mint px-3 py-1 text-xs font-bold text-kizere-forest">Amakuru afite isoko</span>
                </div>
                <p className="mt-4 leading-7 text-gray-700">{place.description}</p>
                <div className="mt-4 space-y-2 text-sm leading-6 text-gray-700">
                  <p><strong className="text-kizere-forest">Aderesi:</strong> {place.address}</p>
                  {place.phone && <p><strong className="text-kizere-forest">Telefone:</strong> {place.phone.includes("·") ? place.phone : <a className="font-bold text-kizere-green underline" href={`tel:${place.phone.replaceAll(" ", "")}`}>{place.phone}</a>}</p>}
                  <p><strong className="text-kizere-forest">Amasaha:</strong> {place.hours}</p>
                  <p><strong className="text-kizere-forest">Abagenewe:</strong> {place.audience}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}, Rwanda`)}`} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-kizere-forest px-4 py-2 text-sm font-bold text-white hover:bg-kizere-green">Reba aho giherereye ↗</a>
                  <a href={place.source} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-kizere-forest px-4 py-2 text-sm font-bold text-kizere-forest hover:bg-kizere-cream">{place.sourceLabel} ↗</a>
                </div>
              </article>
            ))}
            {filteredPlaces.length === 0 && <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-600">Nta hantu habonetse. Gerageza irindi jambo cyangwa uhitemo akarere kose.</div>}
          </div>
        </div>

        <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-extrabold text-kizere-forest">Icyitonderwa ku makuru</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">E-Kizere ntiragenzura ku giti cyayo buri serivisi, abakozi cyangwa amasaha y'ibigo. Amakuru yerekanwa ashingiye ku mbuga z'ibigo byavuzwe kandi ashobora guhinduka. Hamagara ikigo mbere yo kujyayo. Kugaragara hano ntibivuze ko ikigo gifitanye ubufatanye na E-Kizere. Ntiturasoza kugenzura no kwemeza urutonde rw'igihugu hose.</p>
        </section>
      </section>

      <footer className="bg-kizere-forest px-5 py-7 text-center text-xs text-white">E-Kizere Help Map · Prototype iri kubakwa</footer>
    </main>
  );
}
