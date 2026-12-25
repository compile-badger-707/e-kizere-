"use client";
import Link from "next/link";
import { useLanguage } from "./Language";

const links = [
 ["/community", "Umuryango", "Community", "Communauté"],
 ["/her", "E-Kizere HER", "E-Kizere HER", "E-Kizere HER"],
 ["/learning", "Amasomo", "Learning Center", "Centre d’apprentissage"],
 ["/help-map", "Ikarita y’ubufasha", "Help Map", "Carte d’aide"],
 ["/professional-support", "Ubufasha bw’inzobere", "Professional Support", "Soutien professionnel"],
 ["/companion", "AI Companion", "AI Companion", "Assistant IA"]
];
export default function SiteFooter() {
 const {lang} = useLanguage();
 const t = (rw:string,en:string,fr:string) => lang === "rw" ? rw : lang === "en" ? en : fr;
 return <footer className="mt-12 bg-[#264653] text-[#F5FFFE]">
  <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
   <div><Link href="/" className="text-2xl font-black"><svg aria-hidden="true" viewBox="0 0 24 24" className="mr-2 inline-block h-7 w-7 fill-[#74D3CE]"><path d="M21 3C9 3 3 8 5 17c5 4 15 0 16-14Z"/><path d="M3 21c3-6 7-10 13-14" fill="none" stroke="#264653" strokeWidth="1.5" strokeLinecap="round"/></svg>E-Kizere</Link>
   <p className="mt-4 max-w-sm text-sm leading-6 text-[#D1F4F2]">{t("Ahantu ho kubona amakuru n’ubufasha ku buzima bwo mu mutwe mu Rwanda.","A place for mental health information and support in Rwanda.","Un espace d’information et de soutien en santé mentale au Rwanda.")}</p></div>
   <div><h2 className="mb-4 font-bold">{t("Serivisi","Services","Services")}</h2>
   <nav aria-label="Footer services" className="grid gap-3 text-sm text-[#D1F4F2]">{links.map(([href,rw,en,fr])=><Link key={href} href={href} className="hover:text-white hover:underline">{t(rw,en,fr)}</Link>)}</nav></div>
   <div><h2 className="mb-4 font-bold">{t("Twandikire","Contact us","Contactez-nous")}</h2><div className="mb-5 grid gap-2 text-sm text-[#D1F4F2]"><a className="hover:underline" href="tel:+250794555898">Tel: 0794555898</a><a className="hover:underline" href="mailto:festuskabayiza@gmail.com">Email: festuskabayiza@gmail.com</a></div><h2 className="mb-4 font-bold">{t("Ubufasha","Get support","Obtenir de l’aide")}</h2>
   <p className="text-sm leading-6 text-[#D1F4F2]">{t("Mu gihe uri mu kaga kihutirwa, hamagara serivisi z’ubutabazi cyangwa wegere ikigo nderabuzima.","If you are in immediate danger, contact emergency services or go to a health facility.","En cas de danger immédiat, contactez les secours ou rendez-vous dans un établissement de santé.")}</p>
   <Link href="/professional-support" className="mt-4 inline-block rounded-xl bg-[#2A9D8F] px-4 py-2 text-sm font-bold text-white hover:bg-[#237f75]">{t("Shaka ubufasha","Find support","Trouver de l’aide")}</Link></div>
  </div>
  <div className="border-t border-[#74D3CE]/30"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-6 py-5 text-xs text-[#D1F4F2]"><span>© {new Date().getFullYear()} E-Kizere</span><Link href="/privacy" className="hover:underline">{t("Politiki y’ibanga","Privacy Policy","Confidentialité")}</Link><span>Rwanda · {t("Ubufasha n’icyizere","Support and hope","Soutien et espoir")}</span></div></div>
 </footer>;
}
