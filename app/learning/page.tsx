const topics = [
  {
    icon: "🌿",
    title: "Kumenya amarangamutima",
    description: "Kwiga kumenya uko wiyumva, gushyira amazina ku marangamutima no kuyagaragaza mu buryo bwubaka.",
    points: ["Kumenya amarangamutima atandukanye", "Kuvuga uko wiyumva utikanga", "Kumva ko amarangamutima ahinduka"]
  },
  {
    icon: "🧘",
    title: "Kwiyitaho buri munsi",
    description: "Uburyo bworoheje bwo kwita ku mubiri no ku bitekerezo mu buzima bwa buri munsi.",
    points: ["Gusinzira no kuruhuka bihagije", "Gufata akanya ko guhumeka no gutuza", "Kuganira n'umuntu wizeye"]
  },
  {
    icon: "🤝",
    title: "Kubaka umubano mwiza",
    description: "Ubumenyi bufasha kubana n'abandi mu bwubahane, kumvikana no gushyiraho imbibi zinoze.",
    points: ["Kumva no kubaha ibitekerezo by'abandi", "Kuvugana mu bwubahane", "Kumenya kuvuga oya igihe bikenewe"]
  },
  {
    icon: "🛡️",
    title: "Umutekano no gushaka ubufasha",
    description: "Kumenya igihe ikibazo gisaba ubufasha bw'umuntu mukuru wizewe cyangwa inzobere.",
    points: ["Kumenya umuntu wizewe wagana", "Kudasigarana ikibazo gikomeye wenyine", "Gushaka ubufasha bwihuse igihe uri mu kaga"]
  }
];

export default function LearningPage() {
  return (
    <main className="min-h-screen bg-kizere-cream">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="/" className="text-2xl font-extrabold text-kizere-forest">♡ E-Kizere</a>
          <a href="/" className="rounded-xl border border-kizere-forest px-4 py-2 text-sm font-bold text-kizere-forest">← Ahabanza</a>
        </div>
      </header>

      <section className="bg-gradient-to-br from-kizere-cream to-kizere-mint px-5 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-bold uppercase tracking-widest text-kizere-green">E-Kizere Learning Center</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-kizere-forest md:text-5xl">Ubumenyi ni intambwe igana ku mpinduka.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">Amasomo magufi agufasha kwiyimenya, kwiyitaho, kubaka umubano mwiza no kumenya aho washakira ubufasha.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-9">
          <h2 className="text-3xl font-extrabold text-kizere-forest">Hitamo icyo wifuza kwigaho</h2>
          <p className="mt-3 text-gray-600">Izi ni inyigisho z'ibanze zo kwifashisha mu buzima bwa buri munsi.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {topics.map((topic) => (
            <article key={topic.title} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <div className="text-4xl">{topic.icon}</div>
              <h3 className="mt-4 text-xl font-extrabold text-kizere-forest">{topic.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{topic.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700">
                {topic.points.map((point) => <li key={point} className="flex gap-2"><span className="font-bold text-kizere-green">✓</span><span>{point}</span></li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-kizere-mint px-5 py-14">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-extrabold text-kizere-forest">Ntugomba kunyura muri byose wenyine.</h2>
          <p className="mt-4 leading-7 text-gray-700">Niba wowe cyangwa undi muntu ari mu kaga ako kanya, shaka ubufasha bwihuse ku nzego z'ubutabazi cyangwa ku muntu mukuru wizewe uri hafi. Izi nyigisho ntizisimbura ubufasha bw'inzobere.</p>
          <a href="/" className="mt-6 inline-flex rounded-xl bg-kizere-forest px-6 py-3 font-bold text-white">Garuka ahabanza</a>
        </div>
      </section>

      <footer className="bg-kizere-forest px-5 py-8 text-center text-sm text-white">© {new Date().getFullYear()} E-Kizere. Icyizere gitangirira hano.</footer>
    </main>
  );
}
