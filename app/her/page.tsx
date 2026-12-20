"use client";

import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";
import { useMemo, useState } from "react";

type Resource = {
  id: string;
  category: "Kwiyitaho" | "Umutekano" | "Uburenganzira";
  icon: string;
  title: string;
  summary: string;
  details: string[];
};

const resources: Resource[] = [
  {
    id: "feelings",
    category: "Kwiyitaho",
    icon: "💜",
    title: "Kumenya no kwakira amarangamutima",
    summary: "Kwiyumvisha uko umeze ni intambwe ya mbere yo kwiyitaho.",
    details: [
      "Fata akanya wibaze uti: ubu ndumva meze nte? Gerageza kwita izina iryo ranga mutima utiriwe uricira urubanza.",
      "Niba bishoboka, andika ikintu kimwe cyatumye wumva utyo n'ikintu gito cyagufasha muri aka kanya.",
      "Niba amarangamutima akomeye cyangwa akomeza kukubangamira, kuganira n'umuntu wizeye cyangwa inzobere bishobora kugufasha."
    ]
  },
  {
    id: "self-care",
    category: "Kwiyitaho",
    icon: "🌿",
    title: "Kwiyitaho mu buzima bwa buri munsi",
    summary: "Intambwe ntoya ushobora gutangira, ukurikije ubushobozi n'ibihe urimo.",
    details: [
      "Gerageza kuruhuka no gusinzira bihagije uko bishoboka.",
      "Fata amafunguro n'amazi uko umubiri wawe ubyifuza kandi ubishoboye.",
      "Shaka akanya ko gukora ikintu kigutuza: kugenda, guhumeka buhoro, gusoma cyangwa kuganira n'uwo wizeye.",
      "Kwiyitaho si ukwikunda birenze; ni ukwitaho nk'umuntu ufite agaciro."
    ]
  },
  {
    id: "trusted-person",
    category: "Umutekano",
    icon: "🤝",
    title: "Guhitamo umuntu wizeye",
    summary: "Kugira umuntu ushobora kwegera bishobora kugufasha mu bihe bikomeye.",
    details: [
      "Hitamo umuntu wumva akubaha, akumva kandi utinya ko yagushyira mu kaga.",
      "Mubwire icyo ukeneye: ko akumva gusa, ko aguherekeza cyangwa ko agufasha gushaka serivisi iboneye.",
      "Ntugahatirwe gusangiza umuntu amakuru utiteguye kuvuga. Ushobora gutangira uvuga bike."
    ]
  },
  {
    id: "safety",
    category: "Umutekano",
    icon: "🛡️",
    title: "Gutegura umutekano wawe",
    summary: "Niba hari ikintu kiguhangayikishije ku mutekano, tekereza ku ntambwe zishoboka kandi zitagushyira mu kaga kurushaho.",
    details: [
      "Niba bishoboka, menya ahantu hatekanye ushobora kujya n'umuntu ushobora kwegera.",
      "Niba igikoresho cyawe gishobora kugenzurwa, irinde kubikoresha mu gushaka ubufasha igihe bishobora kukongera ibyago; koresha igikoresho gitekanye niba gihari.",
      "Ntukore ikintu gishobora kongera ibyago kubera gusa ko cyanditse hano. Hitamo icyagufasha mu bihe urimo.",
      "Niba uri mu kaga ako kanya, shaka ahantu hatekanye niba bishoboka kandi wegere inzego z'ubutabazi cyangwa umuntu wizeye."
    ]
  },
  {
    id: "rights",
    category: "Uburenganzira",
    icon: "⚖️",
    title: "Agaciro n'uburenganzira bwawe",
    summary: "Ukwiriye kubahwa no gufatwa mu buryo butarimo ihohoterwa cyangwa ivangura.",
    details: [
      "Ufite agaciro kandi ukwiriye kubahwa mu muryango, ku ishuri, ku kazi no mu bandi bantu.",
      "Niba ushaka kumenya uburenganzira bwawe mu kibazo runaka, shakisha amakuru ku nzego zibifitiye ububasha cyangwa umujyanama wizewe.",
      "Ibisobanuro biri kuri iyi page ni amakuru rusange; si ubujyanama mu by'amategeko."
    ]
  },
  {
    id: "ask-help",
    category: "Uburenganzira",
    icon: "📍",
    title: "Gushaka ubufasha bwizewe",
    summary: "Ntugomba guhangana n'ikibazo cyose wenyine.",
    details: [
      "Ushobora kwegera umuntu mukuru wizeye, umukozi ushinzwe imibereho myiza, inzego z'ubuzima cyangwa umuryango wemewe utanga ubufasha.",
      "Banza ugenzure ko serivisi ugiye kwegera yemewe kandi ko uburyo bwo kuganira na yo butekanye kuri wowe.",
      "E-Kizere iracyategura urutonde rw'ahantu hagenzuwe; nta kigo na kimwe cyemejwe kuri iyi page kugeza ubu."
    ]
  }
];

const categories = ["Byose", "Kwiyitaho", "Umutekano", "Uburenganzira"] as const;
type Category = (typeof categories)[number];

export default function HerPage() {
  const [category, setCategory] = useState<Category>("Byose");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [showSupportPlan, setShowSupportPlan] = useState(false);

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return resources.filter((resource) => {
      const matchesCategory = category === "Byose" || resource.category === category;
      const searchableText = `${resource.title} ${resource.summary} ${resource.category} ${resource.details.join(" ")}`.toLocaleLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query]);

  return (
    <main className="min-h-screen bg-kizere-cream">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere</Link>
          <Link href="/" className="text-sm font-bold text-kizere-green">← Ahabanza</Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-kizere-cream to-kizere-mint px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">E-Kizere HER · Inkingi ya kabiri</span>
            <div className="mt-7 text-5xl">💜</div>
            <h1 className="mt-5 text-4xl font-black leading-tight text-kizere-forest md:text-5xl">Ahantu abagore n’abakobwa bumvwa, bagashyigikirwa.</h1>
            <p className="mt-6 text-lg leading-8 text-gray-700">E-Kizere HER igamije guteza imbere umutekano, icyubahiro, ubuzima bwiza n'amahirwe y'abagore n'abakobwa.</p>
            <span className="mt-7 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">Prototype · Amakuru rusange arimo</span>
          </div>
          <div>
            <PhotoBanner
              src="https://images.pexels.com/photos/3023893/pexels-photo-3023893.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Abagore babiri b'Abanyafurika bamwenyura bari kumwe"
              credit="Landry Yao / Pexels"
              creditHref="https://www.pexels.com/photo/two-women-next-to-each-other-3023893/"
            />
            <div className="mt-4 rounded-2xl bg-kizere-forest p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-widest text-kizere-mint">Ubutumwa bwacu</p>
              <p className="mt-3 text-xl font-bold leading-relaxed">“Ijwi ryawe rifite agaciro. Ukwiriye kubahwa, kumvwa no kugira amahitamo atekanye.”</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="max-w-2xl">
          <p className="font-bold uppercase tracking-widest text-kizere-green">Isomere kandi wifashishe</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">Amakuru n'intambwe z'ingirakamaro</h2>
          <p className="mt-4 leading-7 text-gray-600">Hitamo icyiciro cyangwa ushakishe ijambo ushaka. Kanda ku ngingo kugira ngo usome ibisobanuro birambuye.</p>
        </div>

        <label htmlFor="her-search" className="mt-8 block text-sm font-bold text-kizere-forest">Shakisha ingingo</label>
        <input
          id="her-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Urugero: umutekano, amarangamutima..."
          className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-kizere-green focus:ring-2 focus:ring-kizere-mint"
        />

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Hitamo icyiciro">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-kizere-forest text-white" : "border border-gray-300 bg-white text-kizere-forest hover:border-kizere-green"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-gray-500" aria-live="polite">Habonetse ingingo {filteredResources.length}.</p>
        <div className="mt-4 space-y-3">
          {filteredResources.map((resource) => {
            const isOpen = openId === resource.id;
            return (
              <article key={resource.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : resource.id)}
                  aria-expanded={isOpen}
                  aria-controls={`details-${resource.id}`}
                  className="flex w-full items-start gap-4 p-5 text-left md:p-6"
                >
                  <span className="text-3xl" aria-hidden="true">{resource.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold uppercase tracking-wide text-kizere-green">{resource.category}</span>
                    <span className="mt-1 block text-lg font-bold text-kizere-forest">{resource.title}</span>
                    <span className="mt-2 block leading-6 text-gray-600">{resource.summary}</span>
                  </span>
                  <span className="pt-1 text-xl font-bold text-kizere-green" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div id={`details-${resource.id}`} className="border-t border-gray-100 bg-kizere-cream px-6 py-5">
                    <ul className="list-disc space-y-3 pl-5 leading-7 text-gray-700">
                      {resource.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
          {filteredResources.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="font-bold text-kizere-forest">Nta ngingo ibonetse.</p>
              <p className="mt-2 text-sm text-gray-600">Gerageza irindi jambo cyangwa uhitemo icyiciro cya “Byose”.</p>
              <button type="button" onClick={() => { setQuery(""); setCategory("Byose"); }} className="mt-4 rounded-xl bg-kizere-forest px-4 py-2 text-sm font-bold text-white">Siba ibyo washakishije</button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-kizere-cream px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-kizere-green">Ubufasha n'ubwitonzi</p>
            <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">Ukeneye kuvugana n'umuntu wagufasha?</h2>
            <p className="mt-4 leading-7 text-gray-600">Ntugomba gusobanura ibyakubayeho byose icyarimwe. Ushobora gutangira n'intambwe nto, wihitiyemo umuntu wizeye n'igihe cyakubera gitekanye.</p>
          </div>

          <div className="mt-7 rounded-3xl border border-kizere-mint bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">Serivisi yo gusaba ubufasha mu ibanga: ntiratangira</span>
              <span className="text-2xl" aria-hidden="true">🤍</span>
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-kizere-forest">Uburyo bwizewe bwo gutangira</h3>
            <p className="mt-2 leading-7 text-gray-600">Kuri ubu, iyi website ntirakira cyangwa ngo ibike ubutumwa bw'abasaba ubufasha. Ntushyire hano amazina, nimero ya telefoni, aho uherereye cyangwa ibisobanuro by'ikibazo cyawe. Turabanza gutegura uburyo burinda amakuru yawe mbere yo gufungura iyi serivisi.</p>
            <button
              type="button"
              onClick={() => setShowSupportPlan(!showSupportPlan)}
              aria-expanded={showSupportPlan}
              aria-controls="her-support-plan"
              className="mt-5 rounded-xl bg-kizere-forest px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              {showSupportPlan ? "Hisha intambwe" : "Reba intambwe zagufasha"}
            </button>

            {showSupportPlan && (
              <div id="her-support-plan" className="mt-5 rounded-2xl bg-kizere-cream p-5">
                <ol className="list-decimal space-y-3 pl-5 leading-7 text-gray-700">
                  <li><strong>Tekereza ku mutekano:</strong> hitamo igihe n'igikoresho bidashyira ubuzima bwawe mu kaga. Niba igikoresho cyawe gikurikiranwa, ntugikoreshe gushaka ubufasha igihe byakongera ibyago.</li>
                  <li><strong>Hitamo uwo wizeye:</strong> umuntu wumva ko yakumva, akakubaha kandi atazashyira umutekano wawe mu kaga.</li>
                  <li><strong>Vuga icyo ukeneye:</strong> ushobora kumubwira ko ukeneye kumvwa, kuguherekeza cyangwa kugufasha kugera kuri serivisi iboneye. Ntugomba kuvuga ibirenze ibyo witeguye.</li>
                  <li><strong>Genzura serivisi:</strong> mbere yo gusangiza ikigo amakuru yawe, banza umenye niba cyemewe, uko kirinda amakuru n'uko wakivugisha mu mutekano.</li>
                </ol>
                <p className="mt-4 text-sm leading-6 text-gray-600">Niba uri mu kaga ako kanya, shaka ahantu hatekanye niba bishoboka kandi wegere inzego z'ubutabazi cyangwa umuntu wizeye. Ntutegereze ko E-Kizere itanga ubutabazi bwihutirwa.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-bold uppercase tracking-widest text-kizere-green">Aho wabonera ubufasha</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">Ibigo na serivisi zifasha mu Rwanda</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-600">Aya ni amakuru y'ibanze twakuye ku mbuga z'inzego za Leta n'ibigo ubwabyo. Hamagara cyangwa ubanze ugenzure serivisi n'igihe ikorera mbere yo kujyayo. E-Kizere ntihagarariye ibi bigo kandi ntigenzura uko buri dosiye yihariye ikurikiranwa.</p>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-kizere-mint bg-kizere-cream p-6">
              <span className="text-2xl" aria-hidden="true">🏥</span>
              <h3 className="mt-3 text-xl font-extrabold text-kizere-forest">Isange One Stop Centre</h3>
              <p className="mt-2 text-sm font-bold text-kizere-green">Ubuvuzi · Ubufasha bwo mu mutwe · Ubutabera · Kurindwa</p>
              <p className="mt-3 leading-7 text-gray-700">Ibigo bya Isange biri ku bitaro by'uturere mu Rwanda kandi bitanga ubufasha buhuriweho ku bahuye n'ihohoterwa rishingiye ku gitsina cyangwa ihohoterwa rikorerwa abana.</p>
              <p className="mt-4 text-sm font-bold text-kizere-forest"><a href="tel:3029" className="underline decoration-dotted">3029 — Isange One Stop Centre</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:3512" className="underline decoration-dotted">3512 — Kumenyesha ihohoterwa rikorerwa mu rugo cyangwa irishingiye ku gitsina</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:166" className="underline decoration-dotted">166 — Ubutabazi bwihutirwa cyangwa gutanga amakuru ku cyaha</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:116" className="underline decoration-dotted">116 — Kumenyesha ihohoterwa rikorerwa abana</a></p>
              <p className="mt-2 text-xs leading-5 text-gray-600">RIB ivuga ko serivisi za Isange zitangirwa mu bigo 48, amasaha 24 kuri 24 kandi ku buntu.</p>
              <a href="https://www.rib.gov.rw/contact-us" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold text-kizere-green underline">Reba amakuru kuri RIB</a>
            </article>

            <article className="rounded-2xl border border-kizere-mint bg-kizere-cream p-6">
              <span className="text-2xl" aria-hidden="true">⚖️</span>
              <h3 className="mt-3 text-xl font-extrabold text-kizere-forest">Haguruka</h3>
              <p className="mt-2 text-sm font-bold text-kizere-green">Ubufasha mu mategeko · Ubujyanama bwo mu mutwe</p>
              <p className="mt-3 leading-7 text-gray-700">Haguruka ivuga ko itanga ubufasha mu mategeko ku buntu ku bagore n'abakobwa, harimo inama, kubahagararira, kubohereza ku zindi serivisi n'ubufasha bwo mu mitekerereze.</p>
              <p className="mt-4 text-sm font-bold text-kizere-forest"><a href="tel:4311" className="underline decoration-dotted">4311 — Umurongo wa Haguruka</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:+250788300834" className="underline decoration-dotted">+250 788 300 834</a> · Remera, KG 182 St 19, Kigali</p>
              <a href="https://haguruka.org.rw/legal-aid/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-bold text-kizere-green underline">Soma serivisi za Haguruka</a>
            </article>

            <article className="rounded-2xl border border-kizere-mint bg-kizere-cream p-6 md:col-span-2">
              <span className="text-2xl" aria-hidden="true">🏛️</span>
              <h3 className="mt-3 text-xl font-extrabold text-kizere-forest">Minisiteri y'Uburinganire n'Iterambere ry'Umuryango (MIGEPROF)</h3>
              <p className="mt-2 text-sm font-bold text-kizere-green">Amakuru n'ubufasha ku muryango, abagore, abakobwa n'uburenganzira bw'abana</p>
              <p className="mt-3 leading-7 text-gray-700">MIGEPROF ihuza ibikorwa byo gukumira no kurwanya ihohoterwa rikorerwa abagore, abakobwa n'abana. Urubuga rwayo rutangaza umurongo utishyurwa wo kuyibazaho.</p>
              <p className="mt-4 text-sm font-bold text-kizere-forest"><a href="tel:9059" className="underline decoration-dotted">9059 — Umurongo wa MIGEPROF</a></p>
              <a href="https://www.migeprof.gov.rw/family-promotion-and-child-right-protection" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-bold text-kizere-green underline">Reba amakuru ya MIGEPROF</a>
            </article>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
            <strong>Icyitonderwa cy'umutekano:</strong> Niba uri mu kaga ako kanya, ntutegereze igisubizo cya E-Kizere. Hamagara serivisi iboneye cyangwa wegere ahantu hatekanye n'umuntu wizeye niba bishoboka. Niba telefoni yawe igenzurwa, tekereza niba kuyihamagara cyangwa gusura urubuga bishobora kukongera ibyago.
          </div>
          <p className="mt-4 text-xs leading-5 text-gray-500">Amakuru y'iyi directory yagenzuwe ku mbuga zemewe za RIB, MIGEPROF na Haguruka ku wa 19 Ukuboza 2026. Nimero, aho serivisi zitangirwa n'uko zikora bishobora guhinduka; byemeze mbere yo kuyikoresha. Urutonde ntirurasobanura ko E-Kizere ifitanye amasezerano n'ibi bigo.</p>
        </div>
      </section>

      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-5xl rounded-3xl border border-kizere-mint bg-kizere-cream p-7 md:p-10">
          <h2 className="text-2xl font-extrabold text-kizere-forest">Umutekano wawe ni ingenzi</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-gray-700">
            <li>Ntugasangize amakuru akuranga, aho uba cyangwa ijambo ry'ibanga ku mugaragaro.</li>
            <li>Niba umuntu agukorera ihohoterwa cyangwa uri mu kaga ako kanya, shaka ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa inzego z'ubutabazi zibishinzwe.</li>
            <li>Niba igikoresho cyawe gishobora kugenzurwa n'undi muntu, koresha igikoresho gitekanye igihe ushaka ubufasha.</li>
          </ul>
          <p className="mt-6 text-sm leading-6 text-gray-500">Iyi page itanga amakuru rusange gusa; ntabwo isimbura ubufasha bw'inzobere, ubuvuzi, ubujyanama mu by'amategeko cyangwa ubutabazi bwihutirwa. Amakuru y'ibigo n'imibare ya telefoni bizashyirwaho ari uko bimaze kugenzurwa.</p>
        </div>
      </section>

      <footer className="bg-kizere-forest px-5 py-8 text-center text-sm text-white">© {new Date().getFullYear()} E-Kizere. Icyizere gitangirira hano.</footer>
    </main>
  );
}
