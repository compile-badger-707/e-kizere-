"use client";

import Link from "next/link";
import { useState } from "react";

const steps = [
  {
    title: "Menya icyo ukeneye",
    text: "Tekereza ku kibazo ushaka kuganiraho n'ubufasha wifuza. Ntugomba kubanza kugira ibisubizo byose cyangwa gusangiza umuntu buri kintu."
  },
  {
    title: "Shaka inzobere yemewe",
    text: "Baza ikigo cy'ubuzima, umuryango wizewe cyangwa urwego rubifitiye ububasha kukuyobora ku muntu ufite ubumenyi n'impushya zikenewe mu mwuga we."
  },
  {
    title: "Baza ibijyanye n'ibanga",
    text: "Mbere yo gutangira, baza uko amakuru yawe arindwa, niba ibiganiro bigirwa ibanga, n'ibihe amategeko ateganya ko amakuru ashobora gusangizwa abandi."
  },
  {
    title: "Hitamo utisanzuye",
    text: "Ufite uburenganzira bwo kubaza ibibazo, gusaba ibisobanuro no guhagarika ikiganiro niba utisanzuye. Niba bishoboka, ushobora gusaba ko bakwereka ubundi buryo bw'ubufasha."
  }
];

export default function ProfessionalSupportPage() {
  const [showSteps, setShowSteps] = useState(true);

  return (
    <main className="min-h-screen bg-kizere-cream">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere</Link>
          <Link href="/" className="text-sm font-bold text-kizere-green">← Ahabanza</Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-kizere-cream to-kizere-mint px-5 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">E-Kizere Professional Support · Inkingi ya gatanu</span>
          <div className="mt-7 text-5xl" aria-hidden="true">🤝</div>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight text-kizere-forest md:text-5xl">Ubufasha bw'inzobere, mu cyubahiro no mu mutekano.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-700">Iyi nkingi igamije gufasha abantu kumenya uko babona ubujyanama n'ubufasha bw'ababifitiye ubumenyi, no gusobanukirwa uburenganzira bwabo mu gihe bashaka ubufasha.</p>
          <span className="mt-7 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">Biracyategurwa · Ntabwo iratangira gutanga serivisi</span>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 md:p-8">
          <p className="text-sm font-extrabold uppercase tracking-widest text-amber-800">Icyitonderwa cy'ingenzi</p>
          <h2 className="mt-3 text-2xl font-extrabold text-kizere-forest">E-Kizere ntiratangira kwakira cyangwa guhuza abantu n'abajyanama.</h2>
          <p className="mt-3 leading-7 text-gray-700">Kugeza ubu nta rutonde rw'abajyanama rwemejwe, nta gahunda yo kubasaba gahunda yo kubonana ikora, kandi nta makuru y'ibanga y'abashaka ubufasha yakirwa kuri uru rupapuro. Ntitwifuza kuguha amakuru ataremezwa cyangwa kukwizeza serivisi itaraboneka.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-3xl" aria-hidden="true">🧑‍⚕️</div>
            <h2 className="mt-4 text-xl font-extrabold text-kizere-forest">Ubufasha bw'inzobere ni iki?</h2>
            <p className="mt-3 leading-7 text-gray-600">Ni ubufasha butangwa n'umuntu ufite ubumenyi n'ubushobozi byemewe mu mwuga runaka, hakurikijwe inshingano n'amategeko awugenga. Bujyanye n'ikibazo ufite, ashobora kugufasha gusobanukirwa amahitamo no gutegura intambwe zikwiye.</p>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-3xl" aria-hidden="true">💬</div>
            <h2 className="mt-4 text-xl font-extrabold text-kizere-forest">Bitandukaniye he na AI Companion?</h2>
            <p className="mt-3 leading-7 text-gray-600">AI Companion ni porogaramu ishobora gutanga amakuru rusange no kugufasha gutekereza ku ntambwe wakurikiza. Ntabwo ari inzobere, ntisuzuma indwara, ntitanga ubuvuzi cyangwa ubujyanama bw'umwuga, kandi ntisimbura umuntu ubifitiye impamyabumenyi n'impushya.</p>
          </article>
        </div>

        <div className="mt-12">
          <p className="font-bold uppercase tracking-widest text-kizere-green">Uko watangira gushaka ubufasha</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">Intambwe zagufasha guhitamo serivisi yizewe</h2>
          <p className="mt-4 max-w-2xl leading-7 text-gray-600">Izi ni inama rusange. Hitamo izihuye n'ibihe urimo kandi wirinde ikintu cyose gishobora kongera ibyago kuri wowe.</p>
          <button type="button" onClick={() => setShowSteps(!showSteps)} aria-expanded={showSteps} className="mt-6 rounded-full bg-kizere-forest px-5 py-3 text-sm font-bold text-white hover:opacity-90">
            {showSteps ? "Hisha intambwe" : "Reba intambwe"}
          </button>
          {showSteps && (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {steps.map((step, index) => (
                <article key={step.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-kizere-mint font-extrabold text-kizere-forest">{index + 1}</span>
                  <h3 className="mt-4 text-lg font-extrabold text-kizere-forest">{step.title}</h3>
                  <p className="mt-2 leading-7 text-gray-600">{step.text}</p>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 rounded-3xl bg-kizere-forest p-7 text-white md:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-kizere-mint">Umutekano ubanze</p>
          <h2 className="mt-3 text-2xl font-extrabold">Niba uri mu kaga cyangwa ukeneye ubufasha bwihutirwa</h2>
          <p className="mt-4 leading-7 text-gray-100">Ntutegereze ko E-Kizere itangira gukora. Niba bishoboka, jya ahantu hatekanye, wegera umuntu wizeye cyangwa inzego z'ubutabazi zibifitiye ububasha. Niba igikoresho ukoresha gishobora kugenzurwa, shakisha ubufasha ukoresheje igikoresho cyangwa uburyo butagushyira mu kaga.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/her" className="rounded-full bg-white px-5 py-3 text-sm font-bold text-kizere-forest hover:bg-kizere-mint">Reba E-Kizere HER</Link>
            <Link href="/help-map" className="rounded-full border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Reba Help Map</Link>
          </div>
          <p className="mt-4 text-sm leading-6 text-gray-200">Amakuru yo kuri Help Map ashobora kuba ataragenzurwa yose; hamagara serivisi mbere yo kuyigana. Ntabwo urwo rutonde rusimbura serivisi z'ubutabazi.</p>
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white px-5 py-8">
        <div className="mx-auto max-w-5xl text-sm leading-6 text-gray-500">
          E-Kizere Professional Support iracyari mu cyiciro cyo kuyitegura. Ibisobanuro biri kuri uru rupapuro ni amakuru rusange gusa; si ubuvuzi, isuzuma, ubujyanama mu by'amategeko cyangwa serivisi y'ubutabazi. Nta makuru bwite wohereza cyangwa ubika kuri uru rupapuro.
        </div>
      </footer>
    </main>
  );
}
