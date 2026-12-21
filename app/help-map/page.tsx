import Link from "next/link";
import RwandaFacilitiesMap from "./RwandaFacilitiesMap";

const supportLines = [
  {
    name: "RIB — Rwanda Investigation Bureau",
    detail: "Gutanga amakuru ku byaha n'ihohoterwa. 3512 ku ihohoterwa rishingiye ku gitsina; 116 ku ihohoterwa rikorerwa abana; 166 ku gutabaza no gutanga amakuru.",
    phone: "3512",
    website: "https://www.rib.gov.rw/contact-us",
  },
  {
    name: "Isange One Stop Centre — Rutongo District Hospital",
    detail: "Ubufasha ku bahuye n'ihohoterwa, harimo ubuvuzi n'ubufasha bwo mu mitekerereze. Hamagara mbere wemeze amasaha n'uko serivisi itangwa.",
    phone: "+250781730987",
    website: "https://www.rutongohospital.gov.rw/1/services/clinical-service/isange-one-stop-center",
  },
  {
    name: "MIGEPROF",
    detail: "Amakuru ajyanye n'uburinganire, umuryango n'uburenganzira bw'abana. Hamagara mbere yo kujyayo.",
    phone: "9059",
    website: "https://www.migeprof.gov.rw/about",
  },
];

export default function HelpMapPage() {
  return (
    <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
      <section className="bg-gradient-to-br from-[#D1F4F2] to-[#F5FFFE] px-5 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-[#2A9D8F]">E-Kizere · Inkingi ya kane</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight md:text-5xl">Help Map — Shaka ubufasha hafi yawe</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8">Ikarita igufasha kubona ibigo by'ubuzima mu turere tw'u Rwanda, gushakisha ikigo no kureba aho giherereye. Hitamo akarere cyangwa ubwoko bw'ikigo kugira ngo ubone amakuru akwegereye.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#ikarita" className="rounded-xl bg-[#264653] px-5 py-3 font-bold text-white">Fungura ikarita ↓</a>
            <a href="https://facilities.moh.gov.rw/facilities" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#2A9D8F] bg-white px-5 py-3 font-bold text-[#264653]">Rwanda Health Facility Registry ↗</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-extrabold text-amber-950">Ukeneye ubufasha bwihutirwa?</h2>
          <p className="mt-2 text-sm leading-6 text-amber-950">Niba uri mu kaga ako kanya, jya ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa inzego z'ubutabazi. Ku ihohoterwa rishingiye ku gitsina hamagara RIB kuri 3512; ku ihohoterwa rikorerwa abana hamagara 116.</p>
          <div className="mt-3 flex flex-wrap gap-2"><a href="tel:3512" className="rounded-lg bg-amber-950 px-4 py-2 text-sm font-bold text-white">Hamagara 3512</a><a href="tel:116" className="rounded-lg border border-amber-950 px-4 py-2 text-sm font-bold text-amber-950">Hamagara 116</a></div>
        </div>

        <section id="ikarita" className="scroll-mt-24 overflow-hidden rounded-3xl border border-[#D1F4F2] bg-white shadow-sm">
          <div className="border-b border-[#D1F4F2] bg-white p-5 sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">Ikarita y'u Rwanda</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">Ibitaro, ibigo nderabuzima, amavuriro na farumasi</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">Amakuru n'aho ibigo biherereye biva muri Rwanda Health Facilities GIS. Kanda ku kadomo kari ku ikarita kugira ngo urebe izina ry'ikigo; koresha gushakisha no guhitamo akarere kugira ngo ugabanye urutonde.</p>
          </div>
          <div className="p-4 sm:p-6"><RwandaFacilitiesMap /></div>
          <div className="border-t border-[#D1F4F2] bg-[#F5FFFE] p-4 text-xs leading-5 text-gray-600">Inkomoko y'amakuru: Rwanda Health Facilities GIS na Rwanda Master Health Facility Registry, Minisiteri y'Ubuzima. Ikarita igaragaza ibigo by'ubuzima; ntabwo yemeza ko buri kigo gitanga serivisi zihariye z'ubuzima bwo mu mutwe.</div>
        </section>

        <section className="mt-10">
          <div className="mb-5"><p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">Imiyoboro y'ubufasha</p><h2 className="mt-2 text-2xl font-black">Aho wahera usaba ubufasha</h2></div>
          <div className="grid gap-4 lg:grid-cols-3">
            {supportLines.map((item) => (
              <article key={item.name} className="rounded-2xl border border-[#D1F4F2] bg-white p-6 shadow-sm">
                <h3 className="text-lg font-extrabold">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{item.detail}</p>
                <a href={`tel:${item.phone}`} className="mt-5 inline-flex rounded-xl bg-[#264653] px-4 py-2.5 text-sm font-bold text-white">Hamagara {item.phone}</a>
                <a href={item.website} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm font-bold text-[#2A9D8F] underline">Urubuga rwemewe ↗</a>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-9 rounded-2xl border border-[#D1F4F2] bg-white p-5 text-sm leading-6 text-gray-600">
          <strong className="text-[#264653]">Icyitonderwa:</strong> Amakuru y'ibigo ashobora guhinduka. Hamagara ikigo mbere yo kujyayo kugira ngo wemeze aho giherereye, amasaha n'ubwoko bwa serivisi gitanga. Kugaragara ku ikarita ntibivuze ko ikigo gifitanye ubufatanye na E-Kizere.
        </div>
        <div className="mt-8"><Link href="/her" className="font-bold text-[#2A9D8F] underline">Reba E-Kizere HER n'andi makuru y'ubufasha →</Link></div>
      </section>
      <footer className="bg-[#264653] px-5 py-7 text-center text-xs text-white">E-Kizere Help Map · Rwanda</footer>
    </main>
  );
}
