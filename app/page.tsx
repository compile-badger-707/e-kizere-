"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LanguageSelect, useLanguage } from "./components/Language";
import { createClient } from "@/lib/supabase/client";

const pillars = [
  { icon: "♡", title: ["E-Kizere Community","E-Kizere Community","Communauté E-Kizere"], description: ["Umwanya wo kumvwa, kubahana no gufashanya mu buryo bwubaka.","A space for listening, respect and supportive conversations.","Un espace d’écoute, de respect et d’entraide."], image: "/images/services/community.jpg", href: "/community", number: "01" },
  { icon: "✿", title: ["E-Kizere HER","E-Kizere HER","E-Kizere HER"], description: ["Amakuru n'ibikoresho bishyigikira abakobwa n'abagore bakiri bato.","Information and resources supporting girls and young women.","Des informations et ressources pour les filles et les jeunes femmes."], image: "/images/services/her.jpg", href: "/her", number: "02" },
  { icon: "✧", title: ["AI Companion","AI Companion","Assistant IA"], description: ["Umwanya wo gutekereza no kubona amakuru rusange y'ibanze.","A space for reflection and general guidance.","Un espace de réflexion et d’orientation générale."], image: "/images/services/ai-companion.jpg", href: "/companion", number: "03" },
  { icon: "⌖", title: ["Ikarita y'ubufasha","Help Map","Carte d’aide"], description: ["Shakisha ibigo n'ahantu hatanga serivisi z'ubufasha mu Rwanda.","Find facilities and support services across Rwanda.","Trouvez des établissements et services de soutien au Rwanda."], image: "/images/services/help-map.jpg", href: "/help-map", number: "04" },
  { icon: "＋", title: ["Ubufasha bw'inzobere","Professional Support","Soutien professionnel"], description: ["Menya inzira zo kugera ku bajyanama n'inzobere zibifitiye ubushobozi.","Explore ways to reach qualified counselors and professionals.","Découvrez comment joindre des conseillers et professionnels qualifiés."], image: "/images/services/support.jpg", href: "/professional-support", number: "05" },
  { icon: "▤", title: ["Amasomo n'ubumenyi","Learning Center","Centre d’apprentissage"], description: ["Soma kandi wige ku buzima bwo mu mutwe no kwiyitaho.","Learn about mental wellbeing and everyday self-care.","Informez-vous sur la santé mentale et le bien-être au quotidien."], image: "/images/services/learning.jpg", href: "/learning", number: "06" },
];

const copy = {
  rw: {
    eyebrow: "UBUFASHA N'IKIZERE · MU RWANDA", headline: "Nturi wenyine. Hari aho watangirira.", intro: "E-Kizere iguhuza n'amakuru, ibikoresho n'inzira zagufasha kubona ubufasha bukwiye. Umwanya wubakiye ku kubaha umuntu, kumva no kurinda ubuzima bwite.", primary: "Menya serivisi zacu", secondary: "Shaka ubufasha", trust: "Umutekano n'ibanga", trustText: "Dushyira imbere icyubahiro n'umutekano bya buri wese.", photoLabel: "Kumva. Gushyigikira. Kubaka icyizere.", photoText: "Intambwe ntoya yo gushaka ubufasha na yo ifite agaciro.", pillars: "IBYO DUKORA", servicesTitle: "Inzira zitandukanye zo kubona ubufasha", servicesIntro: "Hitamo igice gihuye n'icyo ukeneye uyu munsi. Ushobora gutangira buhoro, ku muvuduko wawe.", aboutEyebrow: "IMPAMVU TURIHO", aboutTitle: "Ubufasha butangirira ku kumva no kumvwa.", aboutText: "E-Kizere ni urubuga rugamije korohereza abantu mu Rwanda kubona amakuru asobanutse, ibikoresho byo kwiyubaka n'inzira zibahuza n'ubufasha bukwiye.", values: [["01","Kubaha","Buri muntu agira agaciro kandi akwiriye kumvwa."],["02","Ibanga","Turashishikariza kurinda amakuru bwite no gusangiza make ashoboka."],["03","Kwegereza","Duhuza abantu n'amakuru y'aho bashobora gushakira ubufasha." ]], stepsEyebrow: "AHO WAHERA", stepsTitle: "Intambwe imwe ishobora gutangiza impinduka.", steps: [["Shaka amakuru","Tangira usoma amakuru yizewe n'ibikoresho byoroshye."],["Hitamo inzira","Reba serivisi ijyanye n'icyo ukeneye n'ibihe urimo."],["Egera ubufasha","Niba bikenewe, shakisha umuntu wizeye cyangwa inzobere." ]], faq: "IBIBAZO BIKUNZE KUBAZWA", faqTitle: "Wamenya iki kuri E-Kizere?", questions: [["E-Kizere ni iki?","Ni urubuga ruhuza abantu n'amakuru, ibikoresho n'inzira zo kubona ubufasha mu Rwanda."],["Ese rusimbura inzobere?","Oya. E-Kizere ntisimbura ubujyanama bw'inzobere, ubuvuzi cyangwa serivisi z'ubutabazi."],["Ese nshobora gukoresha urubuga kuri telefoni?","Yego. Turimo kurwubaka ku buryo rworoha gukoresha kuri telefoni, tablet na mudasobwa."]], ctaTitle: "Ukwiriye kumvwa no gushyigikirwa.", ctaText: "Tangira urugendo rwawe uhitamo igice wumva cyagufasha.", ctaButton: "Tangira hano", safety: "Niba uri mu kaga kihutirwa, ntutegereze igisubizo kuri uru rubuga. Shaka ahantu hatekanye kandi wegere inzego z'ubutabazi cyangwa umuntu wizeye."
  },
  en: {
    eyebrow: "SUPPORT AND HOPE · IN RWANDA", headline: "You are not alone. There is a place to start.", intro: "E-Kizere connects you with information, resources and pathways to appropriate support. A space built around dignity, listening and privacy.", primary: "Explore our services", secondary: "Find support", trust: "Safety and privacy", trustText: "We put the dignity and safety of every person first.", photoLabel: "Listen. Support. Build hope.", photoText: "Even a small step toward support matters.", pillars: "WHAT WE OFFER", servicesTitle: "Different pathways to support", servicesIntro: "Choose the section that feels right for what you need today. Start gently, at your own pace.", aboutEyebrow: "WHY WE EXIST", aboutTitle: "Support begins with listening and being heard.", aboutText: "E-Kizere is a platform designed to help people in Rwanda access clear information, self-development resources and pathways to appropriate support.", values: [["01","Dignity","Every person has value and deserves to be heard."],["02","Privacy","We encourage protecting personal information and sharing only what is necessary."],["03","Connection","We help people find information about where support may be available."]], stepsEyebrow: "WHERE TO BEGIN", stepsTitle: "One step can begin a change.", steps: [["Find information","Start with accessible information and helpful resources."],["Choose a pathway","Explore the service that fits your needs and circumstances."],["Reach out","When needed, connect with someone you trust or a professional."]], faq: "FREQUENTLY ASKED QUESTIONS", faqTitle: "What should you know about E-Kizere?", questions: [["What is E-Kizere?","A platform connecting people with information, resources and pathways to support in Rwanda."],["Does it replace professionals?","No. E-Kizere does not replace professional counseling, healthcare or emergency services."],["Can I use it on my phone?","Yes. We are building the experience to work smoothly on phones, tablets and computers."]], ctaTitle: "You deserve to be heard and supported.", ctaText: "Begin by choosing the section that feels most helpful.", ctaButton: "Start here", safety: "If you are in immediate danger, do not wait for a response on this website. Move to a safe place and contact emergency services or someone you trust."
  },
  fr: {
    eyebrow: "SOUTIEN ET ESPOIR · AU RWANDA", headline: "Vous n’êtes pas seul. Il existe un premier pas.", intro: "E-Kizere vous met en relation avec des informations, des ressources et des pistes pour accéder à un soutien adapté. Un espace fondé sur la dignité, l’écoute et la confidentialité.", primary: "Découvrir nos services", secondary: "Trouver du soutien", trust: "Sécurité et confidentialité", trustText: "La dignité et la sécurité de chaque personne sont prioritaires.", photoLabel: "Écouter. Soutenir. Redonner espoir.", photoText: "Chaque petit pas vers le soutien compte.", pillars: "NOS SERVICES", servicesTitle: "Différents chemins vers le soutien", servicesIntro: "Choisissez la rubrique qui correspond à vos besoins aujourd’hui. Avancez à votre rythme.", aboutEyebrow: "NOTRE RAISON D’ÊTRE", aboutTitle: "Le soutien commence par l’écoute et le fait d’être entendu.", aboutText: "E-Kizere est une plateforme conçue pour faciliter l’accès à des informations claires, à des ressources de développement personnel et à des pistes de soutien adaptées au Rwanda.", values: [["01","Dignité","Chaque personne a de la valeur et mérite d’être écoutée."],["02","Confidentialité","Nous encourageons la protection des données personnelles et le partage du strict nécessaire."],["03","Mise en relation","Nous aidons chacun à trouver des informations sur les lieux de soutien."]], stepsEyebrow: "PAR OÙ COMMENCER", stepsTitle: "Un seul pas peut amorcer un changement.", steps: [["S’informer","Commencez par des informations accessibles et des ressources utiles."],["Choisir une voie","Découvrez le service adapté à vos besoins et à votre situation."],["Demander de l’aide","Si nécessaire, contactez une personne de confiance ou un professionnel."]], faq: "QUESTIONS FRÉQUENTES", faqTitle: "Que faut-il savoir sur E-Kizere ?", questions: [["Qu’est-ce qu’E-Kizere ?","Une plateforme qui relie les personnes à des informations, des ressources et des pistes de soutien au Rwanda."],["La plateforme remplace-t-elle les professionnels ?","Non. E-Kizere ne remplace ni le conseil professionnel, ni les soins de santé, ni les services d’urgence."],["Puis-je utiliser le site sur mon téléphone ?","Oui. Nous concevons une expérience adaptée aux téléphones, tablettes et ordinateurs."]], ctaTitle: "Vous méritez d’être écouté et soutenu.", ctaText: "Commencez en choisissant la rubrique qui vous semble la plus utile.", ctaButton: "Commencer ici", safety: "En cas de danger immédiat, n’attendez pas de réponse sur ce site. Mettez-vous en sécurité et contactez les secours ou une personne de confiance."
  }
};

export default function HomePage() {
  const { lang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountGender, setAccountGender] = useState<"female" | "male" | "anonymous" | "unknown">("unknown");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const c = copy[lang];

  useEffect(() => {
    let active = true;
    const loadAccountGender = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { if (active) { setIsAuthenticated(false); setAccountGender("anonymous"); } return; }
        if (active) setIsAuthenticated(true);
        const { data } = await supabase.from("profiles").select("gender").eq("id", user.id).maybeSingle();
        if (active) setAccountGender(data?.gender === "female" || data?.gender === "male" ? data.gender : "unknown");
      } catch {
        if (active) setAccountGender("unknown");
      }
    };
    void loadAccountGender();
    return () => { active = false; };
  }, []);
  const nav = [
    ["/community", lang === "rw" ? "Umuryango" : lang === "fr" ? "Communauté" : "Community"],
    ...(accountGender === "female" || accountGender === "anonymous" ? [["/her", "HER"]] : []),
    ["/help-map", lang === "rw" ? "Ikarita y'ubufasha" : lang === "fr" ? "Carte d’aide" : "Help Map"],
    ["/learning", lang === "rw" ? "Amasomo" : lang === "fr" ? "Apprendre" : "Learning"],
  ];
  const supportLabel = lang === "rw" ? "Ubufasha" : lang === "fr" ? "Soutien" : "Support";
  const companionLabel = lang === "rw" ? "Umufasha wa AI" : lang === "fr" ? "Assistant IA" : "AI Companion";
  const loginLabel = lang === "rw" ? "Injira" : lang === "fr" ? "Connexion" : "Log in";
  const signupLabel = lang === "rw" ? "Iyandikishe" : lang === "fr" ? "S’inscrire" : "Sign up";
  const dashboardLabel = lang === "rw" ? "Dashboard" : lang === "fr" ? "Tableau de bord" : "Dashboard";
  return (
    <main className="overflow-hidden bg-[#F5FFFE] text-[#264653]">
      <header className="absolute inset-x-0 top-4 z-40 px-3 sm:px-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 border-b border-[#D1F4F2] bg-[#F5FFFE] px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="E-Kizere home"><span className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-white"><img src="/images/log.png" alt="" className="h-10 w-10 object-contain"/></span><span className="text-xl font-black tracking-tight">E-Kizere<span className="text-[#2A9D8F]">.</span></span></Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">{nav.map(([href,label])=><Link key={href} href={href} className="text-xs font-bold text-[#45656B] transition hover:text-[#2A9D8F]">{label}</Link>)}<Link href="/professional-support" className="text-xs font-bold text-[#45656B] hover:text-[#2A9D8F]">{supportLabel}</Link><Link href="/companion" className="text-xs font-bold text-[#45656B] hover:text-[#2A9D8F]">{companionLabel}</Link></nav>
          <div className="flex items-center gap-2"><LanguageSelect/>{isAuthenticated ? <Link href="/dashboard" className="hidden rounded-md bg-[#264653] px-4 py-2.5 text-xs font-bold text-white xl:inline-flex">{dashboardLabel}</Link> : <><Link href="/login" className="hidden rounded-md px-4 py-2 text-xs font-bold xl:inline-flex">{loginLabel}</Link><Link href="/signup" className="hidden rounded-md bg-[#264653] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#2A9D8F] xl:inline-flex">{lang==="rw"?"Tangira":lang==="fr"?"Commencer":"Get started"}</Link></>}<button type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#D1F4F2] text-lg xl:hidden">{menuOpen?"×":"☰"}</button></div>
        </div>
        {menuOpen && <nav className="mx-auto mt-2 grid max-w-7xl gap-1 rounded-xl border border-[#D1F4F2] bg-white p-3 shadow-lg xl:hidden">{[...nav,["/professional-support",supportLabel],["/companion",companionLabel],...(isAuthenticated ? [["/dashboard",dashboardLabel]] : [["/login",loginLabel],["/signup",signupLabel]])].map(([href,label])=><Link key={href} href={href} onClick={()=>setMenuOpen(false)} className="rounded-lg px-4 py-3 text-sm font-bold hover:bg-[#F5FFFE]">{label} →</Link>)}</nav>}
      </header>

      <section className="bg-[#264653] px-5 pb-16 pt-32 text-[#F5FFFE] sm:px-8 lg:pb-20 lg:pt-40">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#74D3CE]">{c.eyebrow}</p>
            <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{c.headline}</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#F5FFFE] sm:text-lg">{c.intro}</p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <a href="#services" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#74D3CE] px-6 py-3 text-sm font-extrabold text-[#264653] transition-colors hover:bg-[#D1F4F2]">
                {c.primary} <span aria-hidden="true" className="ml-2">→</span>
              </a>
              <Link href="/help-map" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#74D3CE] px-6 py-3 text-sm font-bold text-[#F5FFFE] transition-colors hover:bg-[#2A9D8F]">
                {c.secondary}
              </Link>
            </div>
            <p className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#D1F4F2]">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#74D3CE]" />
              {c.trust}
            </p>
          </div>
          <div>
            <img
              src="/images/services/friendship.jpg"
              alt="Young people sharing a supportive moment"
              className="aspect-[4/3] w-full border border-[#74D3CE] object-cover"
              fetchPriority="high"
            />
            <div className="mt-5 border-l-4 border-[#74D3CE] pl-4">
              <p className="text-sm font-extrabold text-[#F5FFFE]">{c.photoLabel}</p>
              <p className="mt-2 text-sm leading-7 text-[#D1F4F2]">{c.photoText}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#F5FFFE] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-5 border-b border-[#D1F4F2] pb-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[.22em] text-[#2A9D8F]">{c.pillars}</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">{c.servicesTitle}</h2>
              <p className="mt-3 max-w-2xl leading-7 text-[#60777D]">{c.servicesIntro}</p>
            </div>
            <span className="text-sm font-bold text-[#527078]">{String(pillars.filter((item) => item.href !== "/her" || accountGender === "female" || accountGender === "anonymous").length).padStart(2, "0")} / E-Kizere</span>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-6 xl:[&>a]:col-span-2 xl:[&>a:nth-child(4):nth-last-child(2)]:col-start-2 xl:[&>a:nth-child(5):last-child]:col-start-4">
            {pillars.filter((item) => item.href !== "/her" || accountGender === "female" || accountGender === "anonymous").map((item) => (
              <Link key={item.href} href={item.href} className="group block">
                <div className="relative overflow-hidden bg-[#D1F4F2]">
                  <img
                    src={item.image}
                    alt={item.title[lang === "rw" ? 0 : lang === "en" ? 1 : 2]}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 bg-[#F5FFFE] px-3 py-2 text-[11px] font-black tracking-widest text-[#264653]">{item.number}</span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-[#D1F4F2] py-5 transition-colors group-hover:border-[#2A9D8F]">
                  <div>
                    <h3 className="text-xl font-black text-[#264653]">{item.title[lang === "rw" ? 0 : lang === "en" ? 1 : 2]}</h3>
                    <p className="mt-2 max-w-sm text-sm leading-7 text-[#60777D]">{item.description[lang === "rw" ? 0 : lang === "en" ? 1 : 2]}</p>
                  </div>
                  <span aria-hidden="true" className="mt-1 shrink-0 text-xl font-bold text-[#2A9D8F] transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-16">
            <div className="relative">
              <img src="/images/services/community.jpg" alt="Young people sharing a supportive conversation" className="aspect-[5/4] w-full object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 max-w-[85%] border-l-4 border-[#74D3CE] bg-[#264653] px-5 py-4 text-[#F5FFFE] sm:px-7">
                <p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#74D3CE]">{c.aboutEyebrow}</p>
                <p className="mt-2 text-lg font-bold leading-snug">{c.photoLabel}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[.2em] text-[#2A9D8F]">{c.aboutEyebrow}</p>
              <h2 className="mt-4 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">{c.aboutTitle}</h2>
              <p className="mt-5 max-w-2xl leading-8 text-[#60777D]">{c.aboutText}</p>
              <Link href="/privacy" className="mt-7 inline-flex items-center gap-2 border-b-2 border-[#2A9D8F] pb-2 text-sm font-extrabold text-[#2A9D8F] transition-colors hover:text-[#264653]">{lang==="rw"?"Soma ibijyanye n'ibanga":lang==="fr"?"Lire notre politique de confidentialité":"Read our privacy approach"} →</Link>
            </div>
          </div>
          <div className="mt-14 grid border-y border-[#D1F4F2] sm:grid-cols-3">
            {c.values.map(([n,title,body])=><article key={n} className="border-b border-[#D1F4F2] px-5 py-7 last:border-b-0 sm:border-b-0 sm:border-r sm:px-7 sm:last:border-r-0">
              <span className="text-xs font-black tracking-widest text-[#2A9D8F]">{n}</span>
              <h3 className="mt-3 text-lg font-black text-[#264653]">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#60777D]">{body}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="bg-[#264653] px-5 py-20 text-[#F5FFFE] sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 border-b border-white/20 pb-9 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#74D3CE]">{c.stepsEyebrow}</p>
            <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">{c.stepsTitle}</h2>
          </div>
          <div className="grid gap-0 md:grid-cols-3">
            {c.steps.map(([title,body],i)=><article key={title} className="border-b border-white/20 py-8 last:border-b-0 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <span className="text-sm font-black tracking-[.18em] text-[#74D3CE]">0{i+1}</span>
              <h3 className="mt-5 text-xl font-black">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#D1F4F2]">{body}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8"><div className="mx-auto max-w-5xl"><div className="mb-9 grid gap-4 border-b border-[#D1F4F2] pb-7 md:grid-cols-[.7fr_1.3fr] md:items-end"><p className="text-xs font-black uppercase tracking-[.2em] text-[#2A9D8F]">{c.faq}</p><h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">{c.faqTitle}</h2></div><div className="divide-y divide-[#D1F4F2] border-y border-[#D1F4F2]">{c.questions.map(([q,a],i)=><details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-extrabold text-[#264653] sm:text-lg"><span className="flex items-start gap-4"><span className="pt-0.5 text-xs font-black tracking-widest text-[#2A9D8F]">0{i+1}</span>{q}</span><span aria-hidden="true" className="shrink-0 text-xl font-medium text-[#2A9D8F] transition-transform group-open:rotate-45">＋</span></summary><p className="mt-4 max-w-3xl pl-9 text-sm leading-7 text-[#60777D]">{a}</p></details>)}</div></div></section>

      <section className="bg-[#D1F4F2] px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto grid max-w-7xl gap-8 border-y border-[#74D3CE] py-9 lg:grid-cols-[1fr_auto] lg:items-center"><div className="max-w-3xl"><p className="text-xs font-black uppercase tracking-[.2em] text-[#2A9D8F]">{c.eyebrow}</p><h2 className="mt-3 text-3xl font-black leading-tight tracking-tight text-[#264653] sm:text-4xl">{c.ctaTitle}</h2><p className="mt-4 max-w-2xl leading-7 text-[#527078]">{c.ctaText}</p></div><Link href="/signup" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#264653] px-7 py-4 text-sm font-extrabold text-white transition-colors hover:bg-[#2A9D8F]">{c.ctaButton}<span aria-hidden="true">→</span></Link></div><p className="mx-auto mt-6 max-w-7xl text-xs leading-6 text-[#527078]">{c.safety}</p></section>
    </main>
  );
}
