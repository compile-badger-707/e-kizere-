const pillars = [
  { icon: "🤝", title: "E-Kizere Community", description: "Umuryango uhuza abantu, uteza imbere kumva, kubahana no gufashanya.", href: "/community", status: "Birimo gutegurwa" },
  { icon: "💜", title: "E-Kizere HER", description: "Igice cyihariye kigamije gushyigikira abagore n’abakobwa.", href: "/her", status: "Birimo gutegurwa" },
  { icon: "🌱", title: "AI Companion", description: "Umufasha w’ikoranabuhanga utanga amakuru rusange n’icyerekezo cy’ibanze.", href: "/companion", status: "Birimo gutegurwa" },
  { icon: "📍", title: "Help Map", description: "Ahantu hazajya hagaragara ibigo by’ubufasha byagenzuwe.", href: "/help-map", status: "Birimo gutegurwa" },
  { icon: "🫶", title: "Professional Support", description: "Uburyo bwo kugera ku bafasha b’inzobere n’inzira zo kuboherezaho.", href: "/professional-support", status: "Birimo gutegurwa" },
  { icon: "📚", title: "Learning Center", description: "Amakuru n’ibikoresho bifasha gusobanukirwa no kwiyubaka.", href: "/learning", status: "Reba ibihari" }
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-gray-200 bg-kizere-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="#home" className="text-2xl font-extrabold tracking-tight text-kizere-forest">♡ E-Kizere</a>
          <nav className="hidden gap-7 text-sm font-semibold text-gray-600 md:flex">
            <a href="#pillars">Inkingi zacu</a><a href="#about">Ibitwerekeye</a><a href="#help">Ubufasha</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="/login" className="rounded-xl border border-kizere-forest px-3 py-2 text-sm font-bold text-kizere-forest">Injira</a>
            <a href="/signup" className="rounded-xl bg-kizere-forest px-3 py-2 text-sm font-bold text-white">Iyandikishe</a>
          </div>
        </div>
      </header>

      <section id="home" className="bg-gradient-to-br from-kizere-cream to-kizere-mint">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="mb-5 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">Digital Support Ecosystem</p>
            <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight text-kizere-forest md:text-6xl">Nturi wenyine. <span className="text-kizere-green">Hari icyizere.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">E-Kizere ni urubuga rugamije guhuza abantu n’amakuru yizewe, umuryango ubashyigikira, n’inzira zibafasha kugera ku bufasha bukwiye.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#pillars" className="rounded-xl bg-kizere-forest px-6 py-3 font-bold text-white hover:bg-kizere-green">Menya inkingi zacu</a>
              <a href="#help" className="rounded-xl border border-kizere-forest bg-white px-6 py-3 font-bold text-kizere-forest">Shaka ubufasha</a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-kizere-forest shadow-xl">
            <img
              src="https://images.pexels.com/photos/27582213/pexels-photo-27582213.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Urubyiruko rw’inshuti ruri kumwe mu munezero"
              className="h-[360px] w-full object-cover md:h-[480px]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-kizere-forest/95 via-kizere-forest/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
              <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">Umuryango · Icyizere · Ubufasha</span>
              <p className="mt-4 max-w-md text-2xl font-bold leading-snug md:text-3xl">“Intambwe ntoya na yo ishobora gutangira urugendo rushya.”</p>
              <p className="mt-3 text-sm text-kizere-mint">— E-Kizere</p>
            </div>
          </div>
          <p className="text-right text-xs text-gray-500 md:col-start-2">Ifoto: Kwizera Theogene / <a className="underline" href="https://www.pexels.com/photo/three-young-people-posing-for-a-photo-together-27582213/" target="_blank" rel="noreferrer">Pexels</a></p>
        </div>
      </section>

      <section id="pillars" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-kizere-green">Uko E-Kizere yubatswe</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest md:text-4xl">Inkingi esheshatu zihuza ubufasha</h2>
          <p className="mt-4 text-gray-600">E-Kizere si urubuga rwo kwigisha gusa. Learning Center ni imwe mu bice bitandatu bigize ecosystem yose.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <a key={pillar.title} href={pillar.href} className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="text-4xl">{pillar.icon}</div>
              <div className="mt-5 flex items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-kizere-forest">{pillar.title}</h3>
                <span className="text-xs font-semibold text-kizere-green">→</span>
              </div>
              <p className="mt-3 leading-7 text-gray-600">{pillar.description}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-wide text-kizere-green">{pillar.status}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="bg-kizere-mint px-5 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-kizere-forest md:text-4xl">Buri wese akwiriye kumvwa no kubahwa.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-700">Intego ya E-Kizere ni ugukora urubuga rworoshye gukoresha, rwubaha ubuzima bwite kandi rutuma kubona amakuru n’ubufasha byoroha.</p>
        </div>
      </section>

      <section id="help" className="px-5 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-kizere-forest">Ukeneye ubufasha bwihuse?</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">Niba wowe cyangwa undi muntu ari mu kaga ako kanya, hamagara inzego z’ubutabazi zo mu gace urimo cyangwa wegere umuntu mukuru wizeye. E-Kizere ntirasimbura serivisi z’ubutabazi cyangwa inzobere.</p>
        <p className="mt-5 text-sm text-gray-500">Iyi ni prototype iri kubakwa. Serivisi zose zigaragara hano ntiziratangira gutangwa.</p>
      </section>

      <footer className="bg-kizere-forest px-5 py-8 text-center text-sm text-white">© {new Date().getFullYear()} E-Kizere. Icyizere gitangirira hano.</footer>
    </main>
  );
}
