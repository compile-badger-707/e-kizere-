"use client";

import Link from "next/link";
import { useLanguage } from "./Language";

const links = [
  ["/about","Ibitwerekeye","About","À propos"],
  ["/community","Umuryango","Community","Communauté"],
  ["/her","E-Kizere HER","E-Kizere HER","E-Kizere HER"],
  ["/companion","Umufasha wa AI","AI Companion","Assistant IA"],
  ["/help-map","Ikarita y’ubufasha","Help Map","Carte d’aide"],
  ["/professional-support","Ubufasha bw’inzobere","Professional Support","Soutien professionnel"],
  ["/learning","Amasomo","Learning Center","Centre d’apprentissage"]
];

export default function SiteFooter() {
  const { lang } = useLanguage();
  const t = (rw:string,en:string,fr:string) => lang === "rw" ? rw : lang === "en" ? en : fr;
  return (
    <footer className="mt-0 bg-[#173943] text-[#F5FFFE]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_.8fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 text-2xl font-black"><span className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-white"><img src="/images/log.png" alt="" className="h-10 w-10 object-contain"/></span>E-Kizere<span className="text-[#74D3CE]">.</span></Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#D1F4F2]/80">{t("Ahantu ho kubona amakuru n’inzira z’ubufasha ku buzima bwo mu mutwe mu Rwanda.","A place to find mental health information and pathways to support in Rwanda.","Un espace pour trouver des informations et des pistes de soutien en santé mentale au Rwanda.")}</p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[.18em] text-[#74D3CE]">UBUFASHA N’ICYIZERE · RWANDA</p>
        </div>
        <div><h2 className="text-sm font-black uppercase tracking-widest text-[#74D3CE]">{t("Serivisi","Explore","Découvrir")}</h2><nav aria-label="Footer services" className="mt-5 grid gap-3 text-sm text-[#D1F4F2]/85">{links.map(([href,rw,en,fr])=><Link key={href} href={href} className="transition hover:translate-x-1 hover:text-white">{t(rw,en,fr)} →</Link>)}</nav></div>
        <div><h2 className="text-sm font-black uppercase tracking-widest text-[#74D3CE]">{t("Umutekano n’ibanga","Safety and privacy","Sécurité et confidentialité")}</h2><p className="mt-5 text-sm leading-7 text-[#D1F4F2]/80">{t("Irinde gusangiza amakuru akuranga mu ruhame. E-Kizere ntisimbura inzobere cyangwa ubutabazi bwihutirwa.","Avoid sharing identifying information publicly. E-Kizere does not replace professionals or emergency services.","Évitez de partager publiquement des informations permettant de vous identifier. E-Kizere ne remplace pas les professionnels ni les services d’urgence.")}</p><Link href="/privacy" className="mt-4 inline-flex rounded-full border border-[#74D3CE]/50 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10">{t("Politiki y’ibanga","Privacy policy","Confidentialité")} →</Link></div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 py-5 text-xs text-[#D1F4F2]/65 sm:px-8"><span>© {new Date().getFullYear()} E-Kizere. {t("Uburenganzira bwose burabitswe.","All rights reserved.","Tous droits réservés.")}</span><span>Rwanda · UBUFASHA N’ICYIZERE</span></div></div>
    </footer>
  );
}
