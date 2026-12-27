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
    website: "https://www.rutongohospital.gov.rw/",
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
      <section className="relative overflow-hidden bg-gradient-to-br from-[#D1F4F2] via-[#F5FFFE] to-white px-5 py-9 md:py-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#74D3CE]/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl animate-kizere-in items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#74D3CE]/60 bg-white/90 px-4 py-2 text-sm font-bold text-[#2A9D8F] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#2A9D8F]" /> E-Kizere · Help Map
            </span>
            <h1 className="mt-6 max-w-xl text-4xl font-black leading-[1.08] tracking-tight text-[#264653] md:text-6xl">Ubufasha buri hafi yawe.</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#45656B]">Shakisha ibitaro n'ahandi hatangirwa ubufasha mu Rwanda. Reba aho biherereye ku ikarita, umenye amakuru y'ibanze, maze uhitemo aho wahera.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ikarita" className="inline-flex items-center rounded-xl bg-[#264653] px-5 py-3.5 font-bold text-white shadow-lg shadow-[#264653]/15 transition hover:-translate-y-0.5 hover:bg-[#2A9D8F]">Shakisha ku ikarita <span className="ml-2">↓</span></a>
              <a href="https://www.moh.gov.rw/affiliates-teaching-hospitals/hospitals" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl border border-[#74D3CE] bg-white/90 px-5 py-3.5 font-bold text-[#264653] transition hover:bg-[#D1F4F2]">Ibitaro byemewe ↗</a>
            </div>
            <p className="mt-5 text-xs font-medium leading-5 text-[#60777D]">Ikarita ikoresha amakuru y'ibigo by'ubuzima n'amasoko ya Leta; hamagara ikigo mbere yo kugisura wemeze serivisi zihari.</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#74D3CE]/50 to-[#264653]/10 blur-xl" />
            <div className="kizere-photo relative overflow-hidden rounded-[1.75rem] border-4 border-white shadow-2xl shadow-[#264653]/15 transition duration-500 hover:-translate-y-1">
              <img src="https://images.pexels.com/photos/31466702/pexels-photo-31466702/free-photo-of-aerial-view-of-kigali-s-modern-skyline.jpeg?auto=compress&dpr=1&h=1000&w=1600" alt="Aerial view of Kigali's modern skyline in Rwanda" className="h-[220px] w-full object-cover sm:h-[260px] lg:h-[300px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16343D]/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D1F4F2]">Rwanda</p>
                  <p className="mt-1 text-2xl font-black">Kigali n'igihugu cyose</p>
                </div>
                <span className="rounded-full border border-white/30 bg-white/15 px-3 py-2 text-xs font-semibold backdrop-blur">Shaka ubufasha</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-extrabold text-amber-950">Ukeneye ubufasha bwihutirwa?</h2>
          <p className="mt-2 text-sm leading-6 text-amber-950">Niba uri mu kaga ako kanya, jya ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa inzego z'ubutabazi. Ku ihohoterwa rishingiye ku gitsina hamagara RIB kuri 3512; ku ihohoterwa rikorerwa abana hamagara 116.</p>
          <div className="mt-3 flex flex-wrap gap-2"><a href="tel:3512" className="rounded-lg bg-amber-950 px-4 py-2 text-sm font-bold text-white">Hamagara 3512</a><a href="tel:116" className="rounded-lg border border-amber-950 px-4 py-2 text-sm font-bold text-amber-950">Hamagara 116</a></div>
        </div>

        <section id="ikarita" className="kizere-card scroll-mt-24 overflow-hidden rounded-3xl border border-[#D1F4F2] bg-white shadow-lg shadow-[#264653]/5">
          <div className="border-b border-[#D1F4F2] bg-white p-5 sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">Ikarita y'u Rwanda</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">Shaka ubufasha bwa mental health mu Rwanda</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-600">Ikarita ihuza ibitaro by'Akarere, ibigo by'icyitegererezo, ibigo byihariye bya mental health n'ibigo nderabuzima. Shakisha izina, hitamo Akarere cyangwa ubwoko bw'ikigo, hanyuma ukande ku kadomo urebe aho giherereye n'icyerekezo.</p>
          </div>
          <div className="p-4 sm:p-6"><RwandaFacilitiesMap /></div>
          <div className="border-t border-[#D1F4F2] bg-[#F5FFFE] p-4 text-xs leading-5 text-gray-600">Inkomoko: <a className="font-bold underline" href="https://facilities.moh.gov.rw/facilities" target="_blank" rel="noopener noreferrer">Rwanda Master Health Facility Registry</a>, <a className="font-bold underline" href="https://www.rbc.gov.rw/locate-our-services" target="_blank" rel="noopener noreferrer">RBC — Locate our services</a> na Rwanda Health Facilities GIS. Amakuru y'ubwoko bwa serivisi ashobora guhinduka; hamagara ikigo mbere yo kugisura.</div>
        </section>

        <details className="mt-8 rounded-2xl border border-[#D1F4F2] bg-white p-4">
          <summary className="cursor-pointer list-none font-extrabold text-[#264653]">{ "Imiyoboro y'ubufasha — Aho wahera usaba ubufasha" } <span className="float-right text-[#2A9D8F]">+</span></summary>
          <section className="mt-5">
          <div className="mb-5"><p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">Imiyoboro y'ubufasha</p><h2 className="mt-2 text-2xl font-black">Aho wahera usaba ubufasha</h2></div>
          <div className="grid gap-4 lg:grid-cols-3">
            {supportLines.map((item) => (
              <article key={item.name} className="kizere-card rounded-2xl border border-[#D1F4F2] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-lg font-extrabold">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{item.detail}</p>
                <a href={`tel:${item.phone}`} className="mt-5 inline-flex rounded-xl bg-[#264653] px-4 py-2.5 text-sm font-bold text-white">Hamagara {item.phone}</a>
                <a href={item.website} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm font-bold text-[#2A9D8F] underline">Urubuga rwemewe ↗</a>
              </article>
            ))}
          </div>
          </section>
        </details>

        <div className="mt-9 rounded-2xl border border-[#D1F4F2] bg-white p-5 text-sm leading-6 text-gray-600">
          <strong className="text-[#264653]">Icyitonderwa:</strong> Amakuru y'ibigo ashobora guhinduka. Hamagara ikigo mbere yo kujyayo kugira ngo wemeze aho giherereye, amasaha n'ubwoko bwa serivisi gitanga. Kugaragara ku ikarita ntibivuze ko ikigo gifitanye ubufatanye na E-Kizere.
        </div>
        <div className="mt-8"><Link href="/her" className="font-bold text-[#2A9D8F] underline">Reba E-Kizere HER n'andi makuru y'ubufasha →</Link></div>
      </section>
      <footer className="bg-[#264653] px-5 py-7 text-center text-xs text-white">E-Kizere Help Map · Rwanda</footer>
    </main>
  );
}
