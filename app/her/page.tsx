import Link from "next/link";

const focusAreas = [
  {
    icon: "💜",
    title: "Kumva no gushyigikirana",
    description: "Ahantu abagore n’abakobwa bazabona ubutumwa bububaha, bubumva kandi butabacira urubanza."
  },
  {
    icon: "🛡️",
    title: "Umutekano n'uburenganzira",
    description: "Amakuru y'ibanze ku burenganzira, kwirinda ihohoterwa no kumenya aho washakira ubufasha bwizewe."
  },
  {
    icon: "🌱",
    title: "Kwiyubaka no kwigirira icyizere",
    description: "Ibikoresho bizafasha mu kwimenya, gufata ibyemezo no guteza imbere ubushobozi bwawe."
  },
  {
    icon: "🤝",
    title: "Kugera ku bufasha",
    description: "Uburyo bwo kumenya inzego n'abatanga ubufasha babifitiye ubushobozi, nyuma yo kugenzurwa."
  }
];

export default function HerPage() {
  return (
    <main className="min-h-screen bg-kizere-cream">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere</Link>
          <Link href="/" className="text-sm font-bold text-kizere-green">← Ahabanza</Link>
        </div>
      </header>

      <section className="bg-gradient-to-br from-kizere-cream to-kizere-mint px-5 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">E-Kizere HER · Inkingi ya kabiri</span>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="text-5xl">💜</div>
              <h1 className="mt-5 text-4xl font-black leading-tight text-kizere-forest md:text-5xl">Ahantu abagore n’abakobwa bumvwa, bagashyigikirwa.</h1>
              <p className="mt-6 text-lg leading-8 text-gray-700">E-Kizere HER igamije guteza imbere umutekano, icyubahiro, ubuzima bwiza n'amahirwe y'abagore n'abakobwa. Ni igice kimwe cya E-Kizere, kandi ntigisimbura ubufasha bw'inzobere.</p>
              <span className="mt-7 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">Iki gice kiracyubakwa</span>
            </div>
            <div className="rounded-3xl bg-kizere-forest p-8 text-white shadow-xl md:p-10">
              <p className="text-sm font-bold uppercase tracking-widest text-kizere-mint">Ubutumwa bwacu</p>
              <p className="mt-5 text-2xl font-bold leading-relaxed">“Ijwi ryawe rifite agaciro. Ukwiriye kubahwa, kumvwa no kugira amahitamo atekanye.”</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="max-w-2xl">
          <p className="font-bold uppercase tracking-widest text-kizere-green">Ibyo twifuza gushyiramo</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">Ubufasha bwubakiye ku cyubahiro cyawe</h2>
          <p className="mt-4 leading-7 text-gray-600">Ibi ni byo E-Kizere HER iteganya gutangaho amakuru n'inzira z'ubufasha. Turabanza kubaka uburyo burinda abakoresha kandi tugenzura amakuru mbere yo kuyatangaza.</p>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <article key={area.title} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <div className="text-4xl">{area.icon}</div>
              <h3 className="mt-5 text-xl font-bold text-kizere-forest">{area.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-16">
        <div className="mx-auto max-w-5xl rounded-3xl border border-kizere-mint bg-kizere-cream p-7 md:p-10">
          <h2 className="text-2xl font-extrabold text-kizere-forest">Umutekano wawe ni ingenzi</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-gray-700">
            <li>Ntugasangize amakuru akuranga, aho uba cyangwa ijambo ry'ibanga ku mugaragaro.</li>
            <li>Niba umuntu agukorera ihohoterwa cyangwa ukaba uri mu kaga ako kanya, shaka ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa inzego z'ubutabazi zibishinzwe.</li>
            <li>Niba igikoresho cyawe gishobora kugenzurwa n'undi muntu, koresha igikoresho gitekanye igihe ushaka ubufasha.</li>
          </ul>
          <p className="mt-6 text-sm leading-6 text-gray-500">Iyi page ni prototype y'amakuru rusange. Ntabwo itanga ubujyanama mu by'amategeko, ubuvuzi cyangwa ubufasha bwihutirwa. Serivisi zose zizabanza gushyirirwaho uburyo bwizewe no kugenzurwa.</p>
        </div>
      </section>

      <footer className="bg-kizere-forest px-5 py-8 text-center text-sm text-white">
        © {new Date().getFullYear()} E-Kizere. Icyizere gitangirira hano.
      </footer>
    </main>
  );
}
