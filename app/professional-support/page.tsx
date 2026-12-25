import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";

const organizations = [
  {
    name: "Isange One Stop Centre — Rutongo District Hospital",
    area: "Rulindo · Intara y'Amajyaruguru",
    description: "Ubufasha ku bahuye n'ihohoterwa, harimo kwakirwa, ubuvuzi n'ubufasha bwo mu mitekerereze. Hamagara mbere wemeze ko serivisi iboneka n'amasaha.",
    phone: "+250781730987",
    link: "https://www.rutongohospital.gov.rw/",
    linkText: "Urubuga rwa Rutongo Hospital — amakuru ya Isange"
  },
  {
    name: "RIB — Rwanda Investigation Bureau",
    area: "Kigali · Serivisi z'igihugu",
    description: "Ushobora gutanga amakuru ku ihohoterwa rishingiye ku gitsina kuri 3512, ku ihohoterwa rikorerwa abana kuri 116, cyangwa gutabaza no gutanga amakuru ku byaha kuri 166.",
    phone: "3512",
    link: "https://www.rib.gov.rw/contact-us",
    linkText: "RIB — amakuru yo kuvugana na bo"
  },
  {
    name: "MIGEPROF",
    area: "Kigali · Serivisi z'igihugu",
    description: "Urwego rwa Leta rutanga amakuru ajyanye n'uburinganire, umuryango n'uburenganzira bw'abana. Si ikigo cy'ubuvuzi bwihutirwa.",
    phone: "9059",
    link: "https://www.migeprof.gov.rw/about",
    linkText: "MIGEPROF — amakuru y'urwego"
  }
];

export default function ProfessionalSupportPage() {
  return (
    <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
      <section className="bg-gradient-to-br from-[#D1F4F2] to-[#F5FFFE] px-5 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-widest text-[#2A9D8F]">Inkingi ya gatanu · E-Kizere</p>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">Professional Support</h1>
            <p className="mt-5 text-lg leading-8">Shaka inzira zo kugera ku bufasha bw'abakozi n'inzego zibifitiye ubumenyi. E-Kizere ishyira imbere ubufasha bwizewe, kubaha ibanga no kurinda umutekano w'abagana serivisi.</p>
          </div>
          <PhotoBanner src="https://images.unsplash.com/photo-1758273241078-8eec353836be?auto=format&fit=crop&w=1600&q=85" alt="Umujyanama ateze amatwi umukobwa mu kiganiro" credit="Vitaly Gariev / Unsplash" creditHref="https://unsplash.com/photos/two-women-talking-in-a-therapy-session-rG5elqddGzo" />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-2xl border border-[#D1F4F2] bg-white p-5">
          <h2 className="text-lg font-extrabold">Ubufasha bwihariye n'ubw'umwuga</h2>
          <p className="mt-2 text-sm leading-7 text-gray-600">Hitamo ikigo gihuye n'icyo ukeneye, urebe amakuru yacyo ku rubuga rwemewe cyangwa ugihamagare. E-Kizere ntishyira umuntu ku rutonde rw'inzobere itabanje kugenzura imyirondoro n'ubushobozi bwe.</p>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {organizations.map((item) => (
            <article key={item.name} className="flex flex-col rounded-2xl border border-[#D1F4F2] bg-white p-6 shadow-sm">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#2A9D8F]">Ikigo n'umuyoboro w'ubufasha</span>
              <h3 className="mt-3 text-xl font-black">{item.name}</h3>
              <p className="mt-2 text-sm font-semibold text-gray-500">{item.area}</p>
              <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">{item.description}</p>
              <a href={`tel:${item.phone}`} className="mt-5 inline-flex w-fit rounded-xl bg-[#264653] px-4 py-2.5 text-sm font-bold text-white">Hamagara {item.phone}</a>
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-bold text-[#2A9D8F] underline">{item.linkText} ↗</a>
            </article>
          ))}
        </div>
        <div className="mt-9 rounded-3xl bg-[#264653] p-7 text-white">
          <h2 className="text-2xl font-black">Shaka ikigo cy'ubuzima kiri hafi yawe</h2>
          <p className="mt-3 leading-7 text-[#D1F4F2]">Koresha Help Map urebe ibitaro, ibigo nderabuzima, amavuriro na farumasi mu turere tw'u Rwanda.</p>
          <Link href="/help-map" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 font-bold text-[#264653]">Fungura Help Map →</Link>
        </div>
        <p className="mt-7 text-sm leading-6 text-gray-500">Niba uri mu kaga ako kanya, ntutegereze igisubizo kuri uru rubuga. Jya ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa uhamagare inzego z'ubutabazi. Banza wemeze amakuru n'amasaha y'ikigo mbere yo kujyayo.</p>
      </section>
    </main>
  );
}
