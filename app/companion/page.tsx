"use client";

import { useState } from "react";

const topics = [
  {
    id: "feelings",
    label: "Ndashaka kuvuga uko merewe",
    reply: "Urakoze gufata umwanya wo kumenya uko wiyumva. Gerageza kwibaza uti: Ni iki cyatumye niyumva gutya? Ni iki nakenera muri aka kanya? Ushobora kwandika ibitekerezo byawe ahantu hizewe cyangwa ukabiganiriza umuntu wizeye. Ntugomba kubikemura byose icyarimwe.",
  },
  {
    id: "calm",
    label: "Ndashaka gutuza",
    reply: "Reka tugerageze umwitozo woroshye: icara ahantu hatekanye, humeka buhoro winjiza umwuka, uwufate akanya gato, hanyuma uwusohore buhoro. Subiramo inshuro nke utiriwe wihatiriza. Niba bitagufasha, ushobora kugenda buhoro cyangwa ukegera umuntu wizeye.",
  },
  {
    id: "relationship",
    label: "Mfite ikibazo mu mibanire",
    reply: "Imibanire ishobora kuzana ibyishimo n'ibibazo. Tekereza ku kintu cyabaye, uko cyakugizeho ingaruka, n'icyo wifuza ko gihinduka. Niba kuganira n'uwo bireba bidateje akaga, hitamo igihe mutuje uvuge uko wiyumva utamushinja. Niba hari ihohoterwa cyangwa iterabwoba, shyira umutekano wawe imbere ushake ubufasha bwizewe.",
  },
  {
    id: "information",
    label: "Nkeneye amakuru rusange",
    reply: "Nshobora kugufasha gutekereza ku kibazo no kukwereka aho watangirira, ariko ubu iyi prototype ntirakoresha AI nyayo kandi ntitanga ibisubizo by'inzobere. Ku makuru ajyanye n'ubuzima, amategeko cyangwa umutekano, genzura amakuru ku rwego rw'inzobere cyangwa urwego rubifitiye ububasha.",
  },
  {
    id: "support",
    label: "Nkeneye umuntu wampa ubufasha",
    reply: "Niba ushaka kuganira n'umuntu cyangwa kubona serivisi z'ubufasha, reba urutonde rw'ibigo n'imirongo y'ubufasha biri mu gice cya E-Kizere HER. E-Kizere ntirakira cyangwa ngo ibike ubusabe bwihariye bw'ubufasha.",
  },
];

export default function CompanionPage() {
  const [selected, setSelected] = useState<string | null>(null);

  const chosenTopic = topics.find((topic) => topic.id === selected);

  return (
    <main className="min-h-screen bg-kizere-cream px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm font-bold text-kizere-green hover:underline">
          ← Subira ahabanza
        </a>

        <section className="mt-6 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="bg-kizere-forest px-6 py-8 text-white sm:px-9">
            <p className="text-sm font-semibold uppercase tracking-wider text-kizere-mint">
              E-Kizere
            </p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">AI Companion</h1>
            <p className="mt-3 max-w-xl leading-7 text-kizere-mint">
              Umwanya wo gutekereza, kubona amakuru rusange no kumenya intambwe ntoya wakurikiza.
            </p>
            <span className="mt-5 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              Prototype — iracyubakwa
            </span>
          </div>

          <div className="space-y-6 px-5 py-7 sm:px-9">
            <div className="rounded-2xl border border-kizere-mint bg-kizere-cream p-4">
              <p className="font-bold text-kizere-forest">Muraho, ikaze muri E-Kizere. ♡</p>
              <p className="mt-2 leading-7 text-gray-700">
                Hitamo icyagufasha muri aka kanya. Nta mpamvu yo gusangiza uru rubuga
                amazina yawe, aderesi, ijambo ry&apos;ibanga cyangwa andi makuru akuranga.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-kizere-forest">
                Ni iki wifuza ko tuganiraho?
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelected(topic.id)}
                    aria-pressed={selected === topic.id}
                    className={`rounded-xl border px-4 py-4 text-left text-sm font-semibold transition hover:border-kizere-green hover:bg-kizere-cream focus:outline-none focus:ring-2 focus:ring-kizere-green ${
                      selected === topic.id
                        ? "border-kizere-green bg-kizere-mint text-kizere-forest"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            {chosenTopic && (
              <section aria-live="polite" className="rounded-2xl border border-kizere-green/30 bg-kizere-mint/60 p-5">
                <p className="text-sm font-bold text-kizere-green">Igitekerezo cyagufasha</p>
                <p className="mt-2 leading-7 text-gray-800">{chosenTopic.reply}</p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mt-4 text-sm font-bold text-kizere-forest underline"
                >
                  Hitamo ikindi
                </button>
              </section>
            )}

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="font-extrabold text-amber-950">Icyitonderwa cy&apos;umutekano</h2>
              <p className="mt-2 text-sm leading-6 text-amber-950">
                Iyi ni prototype ikoresha ubutumwa bwateguwe mbere; AI nyayo ntirashyirwamo.
                Ntabwo isuzuma indwara, itanga ubuvuzi cyangwa ngo isimbure inzobere.
                Niba wowe cyangwa undi muntu muri mu kaga ako kanya, jya ahantu hatekanye,
                wegere umuntu wizeye cyangwa inzego z&apos;ubutabazi zo mu gace urimo.
              </p>
              <a href="/her" className="mt-3 inline-block text-sm font-bold text-kizere-forest underline">
                Reba ibigo n&apos;imirongo y&apos;ubufasha →
              </a>
            </section>

            <p className="text-center text-xs leading-5 text-gray-500">
              Ibyo uhitamo kuri uru rupapuro bigaragarira kuri iki gikoresho gusa muri iyi prototype;
              nta butumwa bwoherezwa kuri server cyangwa ngo bubikwe.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
