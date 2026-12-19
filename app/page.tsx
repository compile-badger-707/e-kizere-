const services = [
  {
    icon: "🌱",
    title: "Ubuzima bwo mu mutwe",
    description: "Amakuru yoroshye afasha gusobanukirwa amarangamutima, kwiyitaho no kumenya igihe cyo gushaka ubufasha."
  },
  {
    icon: "🤝",
    title: "Umuryango n'ubufasha",
    description: "Ahantu hubakiye ku kubahana, kumva no gufashanya nta gucira abandi urubanza."
  },
  {
    icon: "📚",
    title: "Kwiga no kwiyubaka",
    description: "Ibikoresho by'ubumenyi bifasha abantu kwiga no gufata ibyemezo bishingiye ku makuru."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-gray-200 bg-kizere-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="#home" className="text-2xl font-extrabold tracking-tight text-kizere-forest">♡ E-Kizere</a>
          <nav className="hidden gap-7 text-sm font-semibold text-gray-600 md:flex">
            <a href="#services">Serivisi</a>
            <a href="/learning">Iga</a>
            <a href="#about">Ibitwerekeye</a>
            <a href="#help">Ubufasha</a>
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
            <p className="mb-5 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">Ahantu h'icyizere n'ubufasha</p>
            <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight text-kizere-forest md:text-6xl">Nturi wenyine. <span className="text-kizere-green">Hari icyizere.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">E-Kizere iri kubaka urubuga ruzafasha abantu kubona amakuru yizewe, kwiga, no kumenya aho bahera bashaka ubufasha.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#services" className="rounded-xl bg-kizere-forest px-6 py-3 font-bold text-white hover:bg-kizere-green">Menya serivisi</a>
              <a href="#help" className="rounded-xl border border-kizere-forest bg-white px-6 py-3 font-bold text-kizere-forest">Shaka ubufasha</a>
            </div>
          </div>
          <div className="rounded-3xl bg-kizere-forest p-9 text-white shadow-xl md:p-12">
            <div className="text-5xl text-kizere-gold">♡</div>
            <p className="mt-10 text-3xl font-bold leading-snug">“Intambwe ntoya na yo ishobora gutangira urugendo rushya.”</p>
            <p className="mt-5 text-kizere-mint">— E-Kizere</p>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-kizere-green">Ibyo dukora</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest md:text-4xl">Ubufasha butangirira ku kumvwa</h2>
          <p className="mt-4 text-gray-600">Turimo kubaka serivisi zitandukanye zigamije gufasha abantu mu buryo bwizewe kandi bworoshye.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-5 text-xl font-bold text-kizere-forest">{service.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{service.description}</p>
            </article>
          ))}
          <div className="mt-9 text-center">
            <a href="/learning" className="inline-flex rounded-xl bg-kizere-forest px-6 py-3 font-bold text-white hover:bg-kizere-green">Sura Ikigo cy’Ubumenyi →</a>
          </div>
        </div>
      </section>

      <section id="about" className="bg-kizere-mint px-5 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold text-kizere-forest md:text-4xl">Buri wese akwiriye kumvwa no kubahwa.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-700">Intego ya E-Kizere ni ugukora urubuga rworoshye gukoresha, rwubaha ubuzima bwite kandi rutuma kubona amakuru n'ubufasha byoroha.</p>
        </div>
      </section>

      <section id="help" className="px-5 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-kizere-forest">Shaka aho wahera</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">Ikarita y'ibigo bitanga ubufasha n'andi makuru bizongerwamo nyuma yo kugenzura ko byizewe.</p>
        <p className="mt-5 text-sm text-gray-500">Iyi ni prototype y'intangiriro; serivisi z'ubufasha ntiziratangira gutangwa kuri uru rubuga.</p>
      </section>

      <footer className="bg-kizere-forest px-5 py-8 text-center text-sm text-white">
        © {new Date().getFullYear()} E-Kizere. Icyizere gitangirira hano.
      </footer>
    </main>
  );
}
