"use client";
import Link from "next/link";
import { useLanguage } from "../components/Language";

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
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  return (
    <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
      <section className="bg-[#264653] px-5 py-16 text-[#F5FFFE] md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.05fr_.95fr] md:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-widest text-[#74D3CE]">{t("Inkingi ya gatanu · E-Kizere", "Fifth pillar · E-Kizere", "Cinquième pilier · E-Kizere")}</p>
            <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight md:text-6xl">{t("Professional Support", "Professional Support", "Soutien professionnel")}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#D1F4F2]">{t("Shaka inzira zo kugera ku bufasha bw'abakozi n'inzego zibifitiye ubumenyi. E-Kizere ishyira imbere ubufasha bwizewe, kubaha ibanga no kurinda umutekano w'abagana serivisi.", "Find support from qualified professionals and organizations. E-Kizere prioritizes reliable help, confidentiality and safety.", "Trouvez du soutien auprès de professionnels et d’organismes qualifiés. E-Kizere privilégie une aide fiable, la confidentialité et la sécurité.")}</p>
          </div>
          <div className="overflow-hidden border border-white/15"><img src="/images/services/support.jpg" alt="Umujyanama ateze amatwi umuntu ushaka ubufasha" className="h-[260px] w-full object-cover md:h-[340px]" /></div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="border-l-4 border-[#2A9D8F] bg-white px-5 py-5">
          <h2 className="text-lg font-extrabold">{t("Ubufasha bwihariye n'ubw'umwuga", "Specialized and professional support", "Soutien spécialisé et professionnel")}</h2>
          <p className="mt-2 text-sm leading-7 text-gray-600">{t("Hitamo ikigo gihuye n'icyo ukeneye, urebe amakuru yacyo ku rubuga rwemewe cyangwa ugihamagare. E-Kizere ntishyira umuntu ku rutonde rw'inzobere itabanje kugenzura imyirondoro n'ubushobozi bwe.", "Choose an organization and check its official website or call. E-Kizere verifies credentials before listing individual specialists.", "Choisissez un organisme et consultez son site officiel ou appelez-le. E-Kizere vérifie les qualifications avant de répertorier des spécialistes.")}</p>
        </div>
        <div className="mt-7 border border-[#74D3CE] bg-[#D1F4F2] p-6 md:flex md:items-center md:justify-between md:gap-6">
          <div>
            <h2 className="text-xl font-black text-[#264653]">{t("Vugana n'inzobere", "Talk to a specialist", "Parler à un spécialiste")}</h2>
            <p className="mt-2 text-sm leading-6 text-[#45656B]">{t("Hitamo inzobere yemejwe, ufate igihe kiboneka, hanyuma muganire mu ijwi cyangwa kuri video nyuma yo kwemeza gahunda.", "Choose a verified specialist, book an available time, then talk by voice or video after the specialist accepts.", "Choisissez un spécialiste vérifié, réservez un créneau disponible, puis échangez par audio ou vidéo après son acceptation.")}</p>
          </div>
          <Link href="/professional-support/appointments" className="mt-4 inline-flex shrink-0 bg-[#264653] px-5 py-3 font-bold text-white hover:bg-[#2A9D8F] md:mt-0">{t("Fata gahunda →", "Book an appointment →", "Prendre rendez-vous →")}</Link>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {organizations.map((item, index) => (
            <article key={item.name} className="flex flex-col border-t-2 border-[#74D3CE] bg-white p-6 transition-colors hover:bg-[#F5FFFE]">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#2A9D8F]">{t("Ikigo n'umuyoboro w'ubufasha", "Support organization", "Organisme de soutien")}</span>
              <h3 className="mt-3 text-xl font-black">{item.name}</h3>
              <p className="mt-2 text-sm font-semibold text-gray-500">{index === 0 ? t(item.area, "Rulindo · Northern Province", "Rulindo · Province du Nord") : t(item.area, "Kigali · National services", "Kigali · Services nationaux")}</p>
              <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">{lang === "rw" ? item.description : (lang === "en" ? ["Support for people affected by violence, including medical and psychosocial care. Call ahead to confirm availability and hours.", "Report gender-based violence on 3512, child abuse on 116, or crimes and urgent concerns on 166.", "Government agency providing information on gender equality, families and children's rights. Not an emergency medical facility."] : ["Soutien aux personnes victimes de violences, notamment soins médicaux et accompagnement psychosocial. Appelez pour confirmer les horaires et la disponibilité.", "Signalez les violences basées sur le genre au 3512, les violences envers les enfants au 116 ou les crimes et urgences au 166.", "Organisme public informant sur l’égalité de genre, la famille et les droits de l’enfant. Ce n’est pas un service médical d’urgence."])[index]}</p>
              <a href={`tel:${item.phone}`} className="mt-5 inline-flex w-fit rounded-xl bg-[#264653] px-4 py-2.5 text-sm font-bold text-white">{t("Hamagara", "Call", "Appeler")} {item.phone}</a>
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-bold text-[#2A9D8F] underline">{lang === "rw" ? item.linkText : t(item.linkText, "Official website", "Site officiel")} ↗</a>
            </article>
          ))}
        </div>
        <div className="mt-10 bg-[#D1F4F2] p-7 text-[#264653] md:p-9">
          <h2 className="text-2xl font-black">{t("Shaka ikigo cy'ubuzima kiri hafi yawe", "Find a nearby health facility", "Trouver un établissement de santé proche")}</h2>
          <p className="mt-3 leading-7 text-[#45656B]">{t("Koresha Help Map urebe ibitaro, ibigo nderabuzima, amavuriro na farumasi mu turere tw'u Rwanda.", "Use Help Map to find hospitals, health centers, clinics and pharmacies across Rwanda.", "Utilisez la carte pour trouver des hôpitaux, centres de santé, cliniques et pharmacies au Rwanda.")}</p>
          <Link href="/help-map" className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 font-bold text-[#264653]">{t("Fungura Help Map →", "Open Help Map →", "Ouvrir la carte d’aide →")}</Link>
        </div>
        <p className="mt-7 text-sm leading-6 text-gray-500">{t("Niba uri mu kaga ako kanya, ntutegereze igisubizo kuri uru rubuga. Jya ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa uhamagare inzego z'ubutabazi. Banza wemeze amakuru n'amasaha y'ikigo mbere yo kujyayo.", "If you are in immediate danger, do not wait for a reply here. Move somewhere safe if possible, contact someone you trust or call emergency services. Confirm details and hours before visiting.", "En cas de danger immédiat, n’attendez pas de réponse ici. Mettez-vous en sécurité si possible, contactez une personne de confiance ou les secours. Vérifiez les coordonnées et horaires avant de vous déplacer.")}</p>
      </section>
    </main>
  );
}
