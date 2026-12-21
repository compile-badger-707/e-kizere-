const pillars = [
  { icon: "🤝", title: "E-Kizere Community", description: "Umwanya wubakiye ku kumva, kubahana no gufashanya mu buryo butekanye.", href: "/community", status: "Prototype" },
  { icon: "💜", title: "E-Kizere HER", description: "Amakuru n'ubuyobozi bigamije gushyigikira abakobwa n'abagore.", href: "/her", status: "Reba igice" },
  { icon: "🌱", title: "AI Companion", description: "Umufasha w'ikoranabuhanga utanga amakuru rusange n'ubuyobozi bw'ibanze.", href: "/companion", status: "Prototype" },
  { icon: "📍", title: "Help Map", description: "Reba ahantu h'ubufasha n'amakuru y'ibigo afite aho akomoka.", href: "/help-map", status: "Reba igice" },
  { icon: "🫶", title: "Professional Support", description: "Uburyo buzafasha abantu kugera ku bajyanama b'inzobere bamaze kugenzurwa.", href: "/professional-support", status: "Demo gusa" },
  { icon: "📚", title: "Learning Center", description: "Amasomo n'ibikoresho byagufasha gusobanukirwa no kwiyubaka.", href: "/learning", status: "Reba ibihari" }
];

const faqs = [
  { q: "E-Kizere ni iki?", a: "Ni urubuga rugamije guhuza abantu n'amakuru yizewe, umuryango ubashyigikira n'inzira zo kugera ku bufasha bukwiye." },
  { q: "Ese E-Kizere isimbura inzobere mu buzima bwo mu mutwe?", a: "Oya. Amakuru n'ibikoresho biri kuri uru rubuga ntibisimbura ubujyanama bw'inzobere cyangwa serivisi z'ubutabazi." },
  { q: "Ese serivisi zose zirakora ubu?", a: "Oya. E-Kizere iracyubakwa. Bimwe mu bice ni prototypes cyangwa demos, kandi bizagaragazwa neza aho biri." }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-kizere-ink">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <a href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight text-kizere-deep"><span className="grid h-9 w-9 place-items-center rounded-xl bg-kizere-teal text-white">♡</span>E-Kizere</a>
          <nav className="hidden items-center gap-5 text-sm font-semibold text-slate-600 lg:flex">
            <a className="hover:text-kizere-teal" href="#about">Ibitwerekeye</a>
            <a className="hover:text-kizere-teal" href="/companion">AI Companion</a>
            <a className="hover:text-kizere-teal" href="/her">E-Kizere HER</a>
            <a className="hover:text-kizere-teal" href="/help-map">Help Map</a>
            <details className="relative">
              <summary className="cursor-pointer list-none hover:text-kizere-teal">Izindi serivisi ▾</summary>
              <div className="absolute right-0 mt-3 grid min-w-56 gap-1 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-xl">
                <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale hover:text-kizere-teal" href="/community">E-Kizere Community</a>
                <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale hover:text-kizere-teal" href="/professional-support">Professional Support</a>
                <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale hover:text-kizere-teal" href="/learning">Learning Center</a>
                <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale hover:text-kizere-teal" href="#approach">Uko dufasha</a>
                <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale hover:text-kizere-teal" href="#faq">Ibibazo</a>
              </div>
            </details>
          </nav>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-xl border border-kizere-teal px-3 py-2 text-sm font-bold text-kizere-deep">Serivisi ▾</summary>
            <div className="absolute right-0 z-50 mt-2 grid min-w-56 gap-1 rounded-xl border border-slate-200 bg-white p-2 text-sm font-semibold text-slate-700 shadow-xl">
              <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale" href="/companion">AI Companion</a>
              <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale" href="/her">E-Kizere HER</a>
              <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale" href="/help-map">Help Map</a>
              <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale" href="/community">E-Kizere Community</a>
              <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale" href="/professional-support">Professional Support</a>
              <a className="rounded-lg px-3 py-2 hover:bg-kizere-pale" href="/learning">Learning Center</a>
            </div>
          </details>
          <div className="flex items-center gap-2">
            <a href="/login" className="hidden rounded-xl border border-kizere-teal px-4 py-2.5 text-sm font-bold text-kizere-deep transition hover:bg-kizere-pale sm:inline-flex">Injira</a>
            <a href="/signup" className="rounded-xl bg-kizere-teal px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-kizere-deep">Iyandikishe</a>
          </div>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-kizere-deep text-white">
        <div className="absolute inset-0 -z-10">
          <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1800&auto=format&fit=crop" alt="Inshuti ziri kumwe" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-kizere-deep via-kizere-deep/90 to-kizere-blue/65" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-[1.05fr_.95fr] md:py-28">
          <div>
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-cyan-100">UBUFASHA · KUMVA · ICYIZERE</span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-6xl">Nturi wenyine.<br/><span className="text-cyan-200">Hari icyizere.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-100">Ahantu ushobora gushakira amakuru yizewe, kumva ko utari wenyine no kumenya inzira zagufasha gutera intambwe ikurikira.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#services" className="rounded-xl bg-white px-6 py-3.5 font-extrabold text-kizere-deep shadow-lg transition hover:-translate-y-0.5">Menya uko twafasha <span aria-hidden="true">→</span></a>
              <a href="/help-map" className="rounded-xl border border-white/50 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur transition hover:bg-white/20">Shaka aho wafashirizwa</a>
            </div>
            <p className="mt-6 text-xs text-cyan-100/80">Urubuga rwubakiwe urubyiruko n'abantu bose bashaka amakuru n'ubufasha.</p>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] border border-white/20" />
            <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&auto=format&fit=crop" alt="Urubyiruko rw'inshuti ruri kumwe" className="relative h-[330px] w-full rounded-[1.7rem] object-cover shadow-2xl md:h-[430px]" />
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/20 bg-white/95 p-5 text-kizere-deep shadow-xl sm:left-8 sm:right-8">
              <p className="text-xs font-extrabold uppercase tracking-widest text-kizere-teal">Ubutumwa bwa E-Kizere</p>
              <p className="mt-2 text-lg font-bold">“Kuganira ni intambwe ya mbere yo gushaka ubufasha.”</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[.2em] text-kizere-teal">Ibitwerekeye</p>
          <h2 className="mt-4 text-3xl font-black leading-tight text-kizere-deep md:text-4xl">Ubufasha butangirira ku kumva no kumvwa.</h2>
          <p className="mt-5 leading-8 text-slate-600">E-Kizere ni ecosystem y'ikoranabuhanga igamije korohereza abantu kubona amakuru, ibikoresho n'inzira zibahuza n'ubufasha bukwiye mu Rwanda.</p>
          <p className="mt-3 leading-8 text-slate-600">Twita ku mutekano, ubuzima bwite, kubaha buri muntu no gutuma urubuga rworoha gukoresha kuri telefoni.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-kizere-pale p-6"><span className="text-3xl">🛡️</span><h3 className="mt-4 font-extrabold text-kizere-deep">Umutekano</h3><p className="mt-2 text-sm leading-6 text-slate-600">Kubaha ubuzima bwite no gutanga amakuru asobanutse.</p></div>
          <div className="mt-8 rounded-3xl bg-kizere-soft p-6"><span className="text-3xl">💬</span><h3 className="mt-4 font-extrabold text-kizere-deep">Kumva</h3><p className="mt-2 text-sm leading-6 text-slate-600">Gushyigikira ibiganiro byubaka kandi byubahana.</p></div>
          <div className="rounded-3xl bg-kizere-soft p-6"><span className="text-3xl">🌍</span><h3 className="mt-4 font-extrabold text-kizere-deep">Kwegereza</h3><p className="mt-2 text-sm leading-6 text-slate-600">Guhuza abantu n'amakuru y'aho bashobora gufashirizwa.</p></div>
          <div className="mt-8 rounded-3xl bg-kizere-pale p-6"><span className="text-3xl">🌱</span><h3 className="mt-4 font-extrabold text-kizere-deep">Kwiyubaka</h3><p className="mt-2 text-sm leading-6 text-slate-600">Ibikoresho bifasha kwiga no kwita ku mibereho.</p></div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-kizere-teal">Serivisi zacu</p>
            <h2 className="mt-3 text-3xl font-black text-kizere-deep md:text-4xl">Inkingi esheshatu zihuza ubufasha</h2>
            <p className="mt-4 leading-7 text-slate-600">Hitamo igice ushaka kumenya. Buri gice gifite intego yacyo muri E-Kizere.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <a key={pillar.title} href={pillar.href} className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-kizere-teal/40 hover:shadow-xl">
                <div className="flex items-center justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-kizere-pale text-3xl">{pillar.icon}</span><span className="text-xs font-bold text-kizere-teal">0{index + 1}</span></div>
                <h3 className="mt-6 text-xl font-extrabold text-kizere-deep">{pillar.title}</h3>
                <p className="mt-3 min-h-[72px] leading-7 text-slate-600">{pillar.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs font-bold uppercase tracking-wide text-slate-500">{pillar.status}</span><span className="font-extrabold text-kizere-teal transition group-hover:translate-x-1">Sura igice →</span></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="overflow-hidden bg-gradient-to-br from-kizere-deep to-kizere-blue px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-cyan-200">Uko dufasha</p>
            <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">Intambwe ntoya ishobora gutangiza impinduka.</h2>
            <p className="mt-5 leading-8 text-slate-100">Duhuza amakuru, ibikoresho n'inzira zo gushaka ubufasha kugira ngo umuntu abashe guhitamo intambwe imubereye.</p>
            <a href="/her" className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-extrabold text-kizere-deep transition hover:bg-cyan-50">Reba amakuru y'ubufasha →</a>
          </div>
          <div className="space-y-4">
            {[["01","Shaka amakuru","Soma amakuru n'ibikoresho byateguwe mu buryo bworoshye."],["02","Hitamo igikubereye","Reba ibice bya E-Kizere bijyanye n'icyo ushaka."],["03","Shaka ubufasha bukwiye","Niba bikenewe, shakisha umuntu wizewe cyangwa serivisi y'inzobere."]].map(([n,t,d]) => <div key={n} className="flex gap-5 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur"><span className="text-2xl font-black text-cyan-200">{n}</span><div><h3 className="font-extrabold">{t}</h3><p className="mt-1 text-sm leading-6 text-slate-200">{d}</p></div></div>)}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-5 py-20">
        <div className="mb-10 text-center"><p className="text-sm font-extrabold uppercase tracking-[.2em] text-kizere-teal">Ibibazo bikunze kubazwa</p><h2 className="mt-3 text-3xl font-black text-kizere-deep">Wamenya iki kuri E-Kizere?</h2></div>
        <div className="space-y-3">{faqs.map((item) => <details key={item.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-kizere-teal/40 open:bg-kizere-pale/50"><summary className="cursor-pointer list-none font-extrabold text-kizere-deep">{item.q}<span className="float-right text-kizere-teal">＋</span></summary><p className="mt-3 leading-7 text-slate-600">{item.a}</p></details>)}</div>
      </section>

      <section className="bg-kizere-pale px-5 py-14 text-center">
        <h2 className="text-2xl font-black text-kizere-deep md:text-3xl">Ntugomba kunyura muri byose wenyine.</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">Tangira umenye ibikoresho n'amakuru biri kuri E-Kizere.</p>
        <a href="#services" className="mt-6 inline-flex rounded-xl bg-kizere-teal px-6 py-3 font-extrabold text-white shadow transition hover:bg-kizere-deep">Menya serivisi zacu</a>
      </section>

      <footer className="bg-[#062B38] px-5 py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div><a href="/" className="text-2xl font-black">♡ E-Kizere</a><p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">Ubufasha, kumva n'icyizere. Urubuga rukomeje kubakwa mu Rwanda.</p></div>
          <div><h3 className="font-extrabold">Imiyoboro</h3><div className="mt-3 grid gap-2 text-sm text-slate-300"><a href="/her">E-Kizere HER</a><a href="/help-map">Help Map</a><a href="/learning">Learning Center</a></div></div>
          <div><h3 className="font-extrabold">Icyitonderwa cy'umutekano</h3><p className="mt-3 text-sm leading-6 text-slate-300">E-Kizere ntisimbura inzobere cyangwa ubutabazi bwihutirwa. Niba uri mu kaga aka kanya, shakisha ahantu hatekanye kandi wegere umuntu wizeye cyangwa inzego z'ubutabazi.</p></div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/15 pt-5 text-xs text-slate-400">© {new Date().getFullYear()} E-Kizere. Icyizere gitangirira hano.</div>
      </footer>
    </main>
  );
}
