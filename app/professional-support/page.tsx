"use client";

import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";
import { useMemo, useState } from "react";

type Professional = {
  id: string;
  name: string;
  field: string;
  location: string;
  mode: string;
  languages: string;
  description: string;
};

const demoProfessionals: Professional[] = [
  {
    id: "demo-1",
    name: "Umujyanama w'igerageza 01",
    field: "Ubujyanama bwo mu mitekerereze",
    location: "Kigali",
    mode: "Kuri internet cyangwa imbonankubone",
    languages: "Ikinyarwanda · English",
    description: "Umwirondoro w'igerageza werekana aho hazajya hagaragara ubumenyi, aho inzobere ikorera n'uburyo itangamo serivisi."
  },
  {
    id: "demo-2",
    name: "Umujyanama w'igerageza 02",
    field: "Ubufasha mu muryango",
    location: "Northern Province",
    mode: "Kuri internet",
    languages: "Ikinyarwanda · Français",
    description: "Uyu ni umwirondoro w'igerageza gusa. Ibisobanuro by'impamyabumenyi n'ibyemezo bizashyirwamo nyuma yo kugenzurwa."
  },
  {
    id: "demo-3",
    name: "Umujyanama w'igerageza 03",
    field: "Ubufasha ku rubyiruko",
    location: "Eastern Province",
    mode: "Imbonankubone",
    languages: "Ikinyarwanda",
    description: "Iyi karita igaragaza uko abakoresha bazajya babona inzobere n'uburyo ikorana n'abayigana."
  }
];

const fields = ["Byose", "Ubujyanama bwo mu mitekerereze", "Ubufasha mu muryango", "Ubufasha ku rubyiruko"];

export default function ProfessionalSupportPage() {
  const [query, setQuery] = useState("");
  const [field, setField] = useState("Byose");
  const [selected, setSelected] = useState<Professional | null>(null);
  const [bookingFor, setBookingFor] = useState<Professional | null>(null);
  const [date, setDate] = useState("");
  const [mode, setMode] = useState("Kuri internet");
  const [requestSent, setRequestSent] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return demoProfessionals.filter((person) => {
      const matchesField = field === "Byose" || person.field === field;
      const searchable = [person.name, person.field, person.location, person.languages].join(" ").toLocaleLowerCase();
      return matchesField && (!q || searchable.includes(q));
    });
  }, [query, field]);

  function openBooking(person: Professional) {
    setBookingFor(person);
    setDate("");
    setMode("Kuri internet");
    setRequestSent(false);
  }

  return (
    <main className="min-h-screen bg-kizere-cream">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere</Link>
          <Link href="/" className="text-sm font-bold text-kizere-green">← Ahabanza</Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-kizere-cream to-kizere-mint px-5 py-14 md:py-18">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center">
          <div>
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">E-Kizere Professional Support · Inkingi ya gatanu</span>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-5xl" aria-hidden="true">🤝</span>
            <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-amber-900">DEMO · Igerageza gusa</span>
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight text-kizere-forest md:text-5xl">Shaka ubufasha bw'inzobere mu cyubahiro no mu mutekano.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-700">Aha ni ho umukoresha azashobora gushakisha inzobere, kureba umwirondoro wayo no gusaba gahunda yo kuganira, igihe serivisi izaba yatangiye.</p>
          </div>
          <PhotoBanner
            src="https://images.pexels.com/photos/5699451/pexels-photo-5699451.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Umujyanama w'umugore ateze amatwi umuntu mu biro bituje"
            credit="Alex Green / Pexels"
            creditHref="https://www.pexels.com/photo/black-patient-and-psychologist-discussing-problem-in-office-5699451/"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 md:p-6">
          <h2 className="text-lg font-extrabold text-amber-950">⚠️ Iyi ni prototype yo kugerageza, si urutonde rw'inzobere nyazo.</h2>
          <p className="mt-2 leading-7 text-amber-950">Amazina n'imwirondoro bigaragara hano ni iby'igerageza byahimbwe kugira ngo twubake tunagerageze imikorere. Nta muntu uri kuri uru rutonde wemejwe na E-Kizere. Gusaba gahunda ntibyohererezwa umuntu kandi nta gahunda nyayo ibikwa cyangwa yemezwa.</p>
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-bold uppercase tracking-widest text-kizere-green">Urutonde rw'igerageza</p>
              <h2 className="mt-2 text-3xl font-extrabold text-kizere-forest">Shakisha inzobere</h2>
            </div>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-forest">{filtered.length} zigaragara</span>
          </div>

          <label htmlFor="professional-search" className="mt-6 block text-sm font-bold text-kizere-forest">Shakisha izina, serivisi cyangwa ahantu</label>
          <input id="professional-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Urugero: Kigali, urubyiruko..." className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-kizere-green focus:ring-2 focus:ring-kizere-mint" />

          <div className="mt-4 flex flex-wrap gap-2" aria-label="Akayunguruzo ka serivisi">
            {fields.map((item) => (
              <button key={item} type="button" onClick={() => setField(item)} aria-pressed={field === item} className={`rounded-full px-4 py-2 text-sm font-bold transition ${field === item ? "bg-kizere-forest text-white" : "border border-gray-300 bg-white text-kizere-forest"}`}>
                {item}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((person) => (
              <article key={person.id} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kizere-mint text-2xl" aria-hidden="true">👤</div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">DEMO</span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-kizere-forest">{person.name}</h3>
                <p className="mt-1 font-semibold text-kizere-green">{person.field}</p>
                <p className="mt-3 text-sm text-gray-600">📍 {person.location}</p>
                <p className="mt-1 text-sm text-gray-600">🗣️ {person.languages}</p>
                <p className="mt-4 flex-1 text-sm leading-6 text-gray-600">{person.mode}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button type="button" onClick={() => setSelected(person)} className="rounded-full border border-kizere-green px-4 py-2 text-sm font-bold text-kizere-green hover:bg-kizere-mint">Reba umwirondoro</button>
                  <button type="button" onClick={() => openBooking(person)} className="rounded-full bg-kizere-forest px-4 py-2 text-sm font-bold text-white hover:opacity-90">Saba gahunda · DEMO</button>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && <p className="mt-6 rounded-xl bg-white p-6 text-gray-600">Nta mwirondoro uhuye n'ibyo washakishije. Gerageza irindi jambo cyangwa uhitemo “Byose”.</p>}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-xl font-extrabold text-kizere-forest">Uko bizakora serivisi nizimara gutangira</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-gray-600">
              <li>Hitamo inzobere yemejwe.</li>
              <li>Reba ubumenyi, aho ikorera n'indimi ikoresha.</li>
              <li>Saba umunsi n'uburyo bwo kuganira.</li>
              <li>Inzobere cyangwa umukozi wa E-Kizere yemeze gahunda.</li>
              <li>Uhabwe ubutumwa bwo kwemeza gahunda n'amabwiriza y'ibanga.</li>
            </ol>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-xl font-extrabold text-kizere-forest">Itandukaniro na AI Companion</h2>
            <p className="mt-3 leading-7 text-gray-600">AI Companion itanga amakuru rusange gusa. Ntabwo isuzuma cyangwa ngo itange ubuvuzi n'ubujyanama bw'umwuga. Ubufasha bw'inzobere buzajya butangwa n'abantu bafite ubumenyi n'impushya bikenewe, bamaze kugenzurwa.</p>
            <Link href="/companion" className="mt-4 inline-flex font-bold text-kizere-green underline">Jya kuri AI Companion →</Link>
          </article>
        </div>

        <div className="mt-10 rounded-3xl bg-kizere-forest p-7 text-white md:p-9">
          <h2 className="text-2xl font-extrabold">Ukeneye ubufasha bwihutirwa?</h2>
          <p className="mt-3 leading-7 text-gray-100">Ntutegereze ko iyi serivisi itangira. Niba uri mu kaga, shaka ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa inzego z'ubutabazi zibifitiye ububasha.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/her" className="rounded-full bg-white px-5 py-3 text-sm font-bold text-kizere-forest">Reba E-Kizere HER</Link>
            <Link href="/help-map" className="rounded-full border border-white/50 px-5 py-3 text-sm font-bold text-white">Reba Help Map</Link>
          </div>
        </div>
      </section>

      {(selected || bookingFor) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
          <div className="my-8 w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800">Igerageza gusa · DEMO</span>
                <h2 id="dialog-title" className="mt-2 text-2xl font-extrabold text-kizere-forest">{bookingFor ? "Saba gahunda yo kugerageza" : "Umwirondoro w'igerageza"}</h2>
              </div>
              <button type="button" onClick={() => { setSelected(null); setBookingFor(null); }} className="rounded-full bg-gray-100 px-3 py-2 font-bold text-gray-700" aria-label="Funga">✕</button>
            </div>

            {selected && !bookingFor && (
              <div className="mt-5">
                <h3 className="text-xl font-bold text-kizere-forest">{selected.name}</h3>
                <p className="mt-1 font-semibold text-kizere-green">{selected.field}</p>
                <p className="mt-3 leading-7 text-gray-600">{selected.description}</p>
                <div className="mt-4 space-y-2 text-sm text-gray-600"><p>📍 {selected.location}</p><p>🗣️ {selected.languages}</p><p>🗓️ {selected.mode}</p></div>
                <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">Iyi ni data y'igerageza. Nta mwirondoro cyangwa impamyabumenyi by'uyu muntu byagenzuwe kuko atari inzobere nyayo.</p>
                <button type="button" onClick={() => { const person = selected; setSelected(null); openBooking(person); }} className="mt-5 rounded-full bg-kizere-forest px-5 py-3 text-sm font-bold text-white">Gerageza gusaba gahunda</button>
              </div>
            )}

            {bookingFor && (
              <div className="mt-5">
                <p className="text-gray-700">Ugiye kugerageza gusaba gahunda kuri <strong>{bookingFor.name}</strong>. Ntushyiremo izina ryawe, telefone, aderesi cyangwa amakuru y'ibanga.</p>
                {requestSent ? (
                  <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-5">
                    <h3 className="font-extrabold text-green-900">Igerageza ryagenze neza!</h3>
                    <p className="mt-2 leading-7 text-green-900">Urupapuro rwakiriye amakuru y'igerageza muri browser gusa. Nta busabe bwoherejwe, nta nzobere ibimenyeshejwe kandi nta gahunda nyayo yemejwe.</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setRequestSent(true); }} className="mt-5 space-y-4">
                    <div>
                      <label htmlFor="demo-date" className="block text-sm font-bold text-kizere-forest">Umunsi wifuza kugeragezaho</label>
                      <input id="demo-date" required type="date" min={new Date().toISOString().split("T")[0]} value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3" />
                    </div>
                    <div>
                      <label htmlFor="demo-mode" className="block text-sm font-bold text-kizere-forest">Uburyo bwo kuganira</label>
                      <select id="demo-mode" value={mode} onChange={(e) => setMode(e.target.value)} className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3"><option>Kuri internet</option><option>Imbonankubone</option></select>
                    </div>
                    <button type="submit" className="w-full rounded-full bg-kizere-forest px-5 py-3 font-bold text-white">Gerageza kohereza ubusabe</button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="border-t border-gray-200 bg-white px-5 py-8">
        <div className="mx-auto max-w-6xl text-sm leading-6 text-gray-500">E-Kizere Professional Support iracyubakwa. Iyi prototype ntitanga ubujyanama bw'umwuga, ntiyemeza inzobere kandi ntiyakira cyangwa ngo ibike ubusabe nyabwo. Serivisi nyayo izatangira ari uko inzobere, uburyo bwo kurinda amakuru n'imikorere yo kwemeza gahunda bimaze kugenzurwa.</div>
      </footer>
    </main>
  );
}
