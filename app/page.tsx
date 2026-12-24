"use client";
import { LanguageSelect, useLanguage } from "./components/Language";
const pillars = [
  { icon: "🤝", title: "E-Kizere Community", description: "Umwanya wubakiye ku kumva, kubahana no gufashanya mu buryo butekanye.", image: "/images/services/community.jpg", href: "/community" },
  { icon: "💜", title: "E-Kizere HER", description: "Amakuru n'ubuyobozi bigamije gushyigikira abakobwa n'abagore.", image: "/images/services/her.jpg", href: "/her" },
  { icon: "🌱", title: "AI Companion", description: "Umufasha w'ikoranabuhanga utanga amakuru rusange n'ubuyobozi bw'ibanze.", image: "/images/services/ai-companion.jpg", href: "/companion" },
  { icon: "📍", title: "Help Map", description: "Shaka ibigo n'ahantu hatanga ubufasha mu Rwanda.", image: "/images/services/help-map.jpg", href: "/help-map" },
  { icon: "🫶", title: "Professional Support", description: "Menya inzira zo kugera ku bajyanama n'inzobere.", image: "/images/services/support.jpg", href: "/professional-support" },
  { icon: "📚", title: "Learning Center", description: "Amasomo n'ibikoresho byagufasha gusobanukirwa no kwiyubaka.", image: "/images/services/learning.jpg", href: "/learning" }
];

const faqs = [
  { q: "E-Kizere ni iki?", a: "Ni urubuga rugamije guhuza abantu n'amakuru yizewe, umuryango ubashyigikira n'inzira zo kugera ku bufasha bukwiye." },
  { q: "Ese E-Kizere isimbura inzobere mu buzima bwo mu mutwe?", a: "Oya. Amakuru n'ibikoresho biri kuri uru rubuga ntibisimbura ubujyanama bw'inzobere cyangwa serivisi z'ubutabazi." },
  { q: "Ni hehe nabona ibigo by'ubuzima mu Rwanda?", a: "Jya kuri Help Map urebe ikarita n'urutonde rw'ibigo biri mu gitabo cy'ibigo by'ubuzima cya Minisiteri y'Ubuzima." }
];

export default function HomePage() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const translations: Record<string, [string, string]> = {"Umwanya wo kumvwa no gushyigikirwa":["A space to be heard and supported","Un espace pour être écouté et soutenu"],"Ibitwerekeye":["About us","À propos"],"Ubufasha butangirira ku kumva no kumvwa.":["Support begins with listening and being heard.","Le soutien commence par l’écoute."],"E-Kizere ni ecosystem y'ikoranabuhanga igamije korohereza abantu kubona amakuru, ibikoresho n'inzira zibahuza n'ubufasha bukwiye mu Rwanda.":["E-Kizere is a digital platform that helps people in Rwanda find information, tools and ways to access appropriate support.","E-Kizere est une plateforme numérique qui facilite l’accès à l’information, aux outils et au soutien adapté au Rwanda."],"Twita ku mutekano, ubuzima bwite, kubaha buri muntu no gutuma urubuga rworoha gukoresha kuri telefoni.":["We value safety, privacy, respect for everyone and ease of use on mobile devices.","Nous privilégions la sécurité, la vie privée, le respect de chacun et la facilité d’utilisation sur mobile."],"Umutekano":["Safety","Sécurité"],"Kubaha ubuzima bwite no gutanga amakuru asobanutse.":["Respecting privacy and providing clear information.","Respecter la vie privée et fournir des informations claires."],"Kumva":["Listening","Écoute"],"Gushyigikira ibiganiro byubaka kandi byubahana.":["Supporting constructive and respectful conversations.","Favoriser des échanges constructifs et respectueux."],"Kwegereza":["Connecting","Mise en relation"],"Guhuza abantu n'amakuru y'aho bashobora gufashirizwa.":["Helping people find where to get support.","Aider chacun à trouver où obtenir du soutien."],"Kwiyubaka":["Growth","Épanouissement"],"Ibikoresho bifasha kwiga no kwita ku mibereho.":["Tools for learning and well-being.","Des outils pour apprendre et prendre soin de soi."],"Serivisi zacu":["Our services","Nos services"],"Inkingi esheshatu zihuza ubufasha":["Six pillars connecting you to support","Six piliers pour accéder au soutien"],"Hitamo igice ushaka kumenya. Buri gice gifite intego yacyo muri E-Kizere.":["Explore each section to discover what it offers.","Découvrez chaque rubrique et son objectif."],"Sura igice →":["Explore section →","Découvrir →"],"Umwanya wubakiye ku kumva, kubahana no gufashanya mu buryo butekanye.":["A space for listening, respect and mutual support.","Un espace d’écoute, de respect et d’entraide."],"Amakuru n'ubuyobozi bigamije gushyigikira abakobwa n'abagore.":["Information and guidance to support girls and women.","Des informations et des conseils pour soutenir les filles et les femmes."],"Umufasha w'ikoranabuhanga utanga amakuru rusange n'ubuyobozi bw'ibanze.":["A digital companion offering general information and basic guidance.","Un assistant numérique proposant des informations générales et des repères."],"Shaka ibigo n'ahantu hatanga ubufasha mu Rwanda.":["Find facilities and places offering support in Rwanda.","Trouvez des établissements et lieux de soutien au Rwanda."],"Menya inzira zo kugera ku bajyanama n'inzobere.":["Find ways to reach counselors and specialists.","Découvrez comment contacter des conseillers et des spécialistes."],"Amasomo n'ibikoresho byagufasha gusobanukirwa no kwiyubaka.":["Lessons and tools to build understanding and grow.","Des leçons et des outils pour mieux comprendre et évoluer."],"Uko dufasha":["How we help","Comment nous aidons"],"Intambwe ntoya ishobora gutangiza impinduka.":["A small step can start a change.","Un petit pas peut amorcer un changement."],"Duhuza amakuru, ibikoresho n'inzira zo gushaka ubufasha kugira ngo umuntu abashe guhitamo intambwe imubereye.":["We bring together information, tools and ways to find support so you can choose a step that suits you.","Nous réunissons des informations, des outils et des pistes de soutien pour vous aider à choisir la suite."],"Reba amakuru y'ubufasha →":["Explore support information →","Voir les informations de soutien →"],"Shaka amakuru":["Find information","Chercher des informations"],"Soma amakuru n'ibikoresho byateguwe mu buryo bworoshye.":["Read accessible information and explore tools.","Consultez des informations accessibles et des outils."],"Hitamo igikubereye":["Choose what suits you","Choisir ce qui vous convient"],"Reba ibice bya E-Kizere bijyanye n'icyo ushaka.":["Explore the E-Kizere sections relevant to you.","Explorez les rubriques E-Kizere qui répondent à vos besoins."],"Shaka ubufasha bukwiye":["Find appropriate support","Trouver un soutien adapté"],"Niba bikenewe, shakisha umuntu wizewe cyangwa serivisi y'inzobere.":["If needed, find a trusted person or professional service.","Si nécessaire, trouvez une personne de confiance ou un service spécialisé."],"Ibibazo bikunze kubazwa":["Frequently asked questions","Questions fréquentes"],"Wamenya iki kuri E-Kizere?":["What would you like to know about E-Kizere?","Que souhaitez-vous savoir sur E-Kizere ?"],"E-Kizere ni iki?":["What is E-Kizere?","Qu’est-ce qu’E-Kizere ?"],"Ni urubuga rugamije guhuza abantu n'amakuru yizewe, umuryango ubashyigikira n'inzira zo kugera ku bufasha bukwiye.":["A platform connecting people with reliable information, a supportive community and ways to find appropriate help.","Une plateforme qui propose des informations fiables, une communauté de soutien et des pistes d’aide."],"Ese E-Kizere isimbura inzobere mu buzima bwo mu mutwe?":["Does E-Kizere replace mental health professionals?","E-Kizere remplace-t-il les professionnels de santé mentale ?"],"Oya. Amakuru n'ibikoresho biri kuri uru rubuga ntibisimbura ubujyanama bw'inzobere cyangwa serivisi z'ubutabazi.":["No. This information and these tools do not replace professional advice or emergency services.","Non. Ces informations et outils ne remplacent pas les conseils professionnels ni les services d’urgence."],"Ni hehe nabona ibigo by'ubuzima mu Rwanda?":["Where can I find health facilities in Rwanda?","Où trouver des établissements de santé au Rwanda ?"],"Jya kuri Help Map urebe ikarita n'urutonde rw'ibigo biri mu gitabo cy'ibigo by'ubuzima cya Minisiteri y'Ubuzima.":["Visit Help Map to view the map and facilities listed by the Ministry of Health.","Consultez Help Map pour voir la carte et les établissements répertoriés par le ministère de la Santé."],"Ntugomba kunyura muri byose wenyine.":["You don’t have to go through it all alone.","Vous n’avez pas à tout affronter seul."],"Tangira umenye ibikoresho n'amakuru biri kuri E-Kizere.":["Explore the tools and information available on E-Kizere.","Découvrez les outils et informations disponibles sur E-Kizere."],"Menya serivisi zacu":["Explore our services","Découvrir nos services"],"Ubufasha, kumva n'icyizere. Ahantu ho gushakira amakuru n'inzira z'ubufasha mu Rwanda.":["Support, listening and hope. Find information and ways to get help in Rwanda.","Soutien, écoute et espoir. Trouvez des informations et des pistes d’aide au Rwanda."],"Imiyoboro":["Links","Liens"],"Icyitonderwa cy'umutekano":["Safety notice","Avis de sécurité"],"E-Kizere ntisimbura inzobere cyangwa ubutabazi bwihutirwa. Niba uri mu kaga aka kanya, shakisha ahantu hatekanye kandi wegere umuntu wizeye cyangwa inzego z'ubutabazi.":["E-Kizere does not replace professionals or emergency services. If you are in immediate danger, find a safe place and contact someone you trust or emergency services.","E-Kizere ne remplace pas les professionnels ni les services d’urgence. En cas de danger immédiat, mettez-vous en sécurité et contactez une personne de confiance ou les secours."],"Icyizere gitangirira hano.":["Hope starts here.","L’espoir commence ici."]};
  const tr = (rw: string) => lang === "rw" ? rw : translations[rw]?.[lang === "en" ? 0 : 1] ?? rw;
  return (
    <main className="min-h-screen bg-white text-kizere-ink">
      <header className="absolute left-0 right-0 top-4 z-40 px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/70 bg-white px-5 py-3 shadow-xl md:px-7">
          <a href="/" className="flex shrink-0 items-center gap-2 text-xl font-black tracking-tight text-kizere-deep"><span className="grid h-9 w-9 place-items-center rounded-full bg-kizere-teal text-xl text-white">♡</span><span>E-Kizere</span></a>
          <nav aria-label="Main navigation" className="hidden items-center gap-4 overflow-x-auto whitespace-nowrap text-xs font-bold text-slate-600 lg:flex">
            <a className="hover:text-kizere-teal" href="/community">{t("Community","Community","Communauté")}</a><a className="hover:text-kizere-teal" href="/her">{t("HER","HER","HER")}</a><a className="hover:text-kizere-teal" href="/companion">{t("AI Companion","AI Companion","Assistant IA")}</a><a className="hover:text-kizere-teal" href="/help-map">{t("Help Map","Help Map","Carte d’aide")}</a><a className="hover:text-kizere-teal" href="/professional-support">{t("Professional Support","Professional Support","Soutien professionnel")}</a><a className="hover:text-kizere-teal" href="/learning">{t("Learning","Learning","Apprentissage")}</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2"><LanguageSelect /><a href="/login" className="hidden rounded-full border border-kizere-deep px-4 py-2 text-xs font-bold text-kizere-deep transition hover:bg-kizere-pale sm:inline-flex">{t("Injira","Log in","Connexion")}</a><a href="/signup" className="rounded-full bg-kizere-deep px-4 py-2.5 text-xs font-bold text-white transition hover:bg-kizere-teal">{t("Iyandikishe","Sign up","S’inscrire")}</a></div>
        </div>
      </header>

      <section className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-kizere-deep pb-20 pt-32 text-white md:min-h-[760px]">
        <div className="absolute inset-0 -z-10">
          <img src="/images/services/friendship.jpg" alt="Young people sharing friendship and support" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(42,157,143,0.98)_0%,rgba(42,157,143,0.92)_30%,rgba(38,70,83,0.45)_58%,rgba(15,35,42,0.25)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#173943]/75 via-transparent to-[#173943]/10" />
        </div>
        <div className="mx-auto w-full max-w-7xl px-5">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-white/50 bg-white/75 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.13em] text-kizere-deep shadow-sm">{t("UBUFASHA N'ICYIZERE · MU RWANDA","SUPPORT AND HOPE · IN RWANDA","SOUTIEN ET ESPOIR · AU RWANDA")}</span>
            <h1 className="mt-7 text-4xl font-black leading-[1.12] tracking-tight text-[#153B46] drop-shadow-sm sm:text-5xl md:text-6xl lg:text-7xl">{t("Nturi wenyine.","You are not alone.","Vous n’êtes pas seul.")}<br/>{t("Hari ","There is ","Il y a ")}<span className="text-white">{t("icyizere.","hope.","de l’espoir.")}</span></h1>
            <p className="mt-6 max-w-xl text-base font-medium leading-8 text-white drop-shadow-md sm:text-lg">{t("E-Kizere ni urubuga ruguhuza n'amakuru yizewe, umuryango ugushyigikira n'inzira zagufasha kwita ku buzima bwo mu mutwe.","E-Kizere connects you with reliable information, a supportive community and ways to care for your mental health.","E-Kizere vous propose des informations fiables, une communauté de soutien et des pistes pour prendre soin de votre santé mentale.")}</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="/community" className="rounded-xl bg-[#173943] px-6 py-4 text-sm font-extrabold text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#102D36]">{t("Tangira kuganira","Start a conversation","Commencer à discuter")}</a><a href="/help-map" className="rounded-xl border border-white/80 bg-white/10 px-6 py-4 text-sm font-extrabold text-white shadow-lg backdrop-blur-sm transition hover:bg-white/20">{t("Shaka ubufasha hafi yawe","Find help near you","Trouver de l’aide près de vous")}</a></div>
            <p className="mt-6 text-xs font-semibold text-white/90">{t("Kumva · Gushyigikira · Kugarura icyizere","Listen · Support · Restore hope","Écouter · Soutenir · Redonner espoir")}</p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[#15191B]/95 text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 text-xs font-semibold sm:text-sm"><span>♡ {tr("Umwanya wo kumvwa no gushyigikirwa")}</span><span className="hidden text-teal-300 sm:inline">•</span><span>{t("Amakuru yizewe ku buzima bwo mu mutwe","Reliable mental health information","Informations fiables sur la santé mentale")}</span><span className="hidden text-teal-300 sm:inline">•</span><span>{t("Inzira zo kubona ubufasha mu Rwanda","Ways to find help in Rwanda","Des pistes pour trouver de l’aide au Rwanda")}</span></div></div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[.2em] text-kizere-teal">{tr("Ibitwerekeye")}</p>
          <h2 className="mt-4 text-3xl font-black leading-tight text-kizere-deep md:text-4xl">{tr("Ubufasha butangirira ku kumva no kumvwa.")}</h2>
          <p className="mt-5 leading-8 text-slate-600">{tr("E-Kizere ni ecosystem y'ikoranabuhanga igamije korohereza abantu kubona amakuru, ibikoresho n'inzira zibahuza n'ubufasha bukwiye mu Rwanda.")}</p>
          <p className="mt-3 leading-8 text-slate-600">{tr("Twita ku mutekano, ubuzima bwite, kubaha buri muntu no gutuma urubuga rworoha gukoresha kuri telefoni.")}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-kizere-pale p-6"><span className="text-3xl">🛡️</span><h3 className="mt-4 font-extrabold text-kizere-deep">{tr("Umutekano")}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{tr("Kubaha ubuzima bwite no gutanga amakuru asobanutse.")}</p></div>
          <div className="mt-8 rounded-3xl bg-kizere-soft p-6"><span className="text-3xl">💬</span><h3 className="mt-4 font-extrabold text-kizere-deep">{tr("Kumva")}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{tr("Gushyigikira ibiganiro byubaka kandi byubahana.")}</p></div>
          <div className="rounded-3xl bg-kizere-soft p-6"><span className="text-3xl">🌍</span><h3 className="mt-4 font-extrabold text-kizere-deep">{tr("Kwegereza")}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{tr("Guhuza abantu n'amakuru y'aho bashobora gufashirizwa.")}</p></div>
          <div className="mt-8 rounded-3xl bg-kizere-pale p-6"><span className="text-3xl">🌱</span><h3 className="mt-4 font-extrabold text-kizere-deep">{tr("Kwiyubaka")}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{tr("Ibikoresho bifasha kwiga no kwita ku mibereho.")}</p></div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-kizere-teal">{tr("Serivisi zacu")}</p>
            <h2 className="mt-3 text-3xl font-black text-kizere-deep md:text-4xl">{tr("Inkingi esheshatu zihuza ubufasha")}</h2>
            <p className="mt-4 leading-7 text-slate-600">{tr("Hitamo igice ushaka kumenya. Buri gice gifite intego yacyo muri E-Kizere.")}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <a key={pillar.title} href={pillar.href} className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-kizere-teal/40 hover:shadow-xl">
                <img src={pillar.image} alt={pillar.title} className="mb-5 h-44 w-full rounded-2xl object-cover" loading="lazy" />
                <div className="flex items-center justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-kizere-pale text-3xl">{pillar.icon}</span><span className="text-xs font-bold text-kizere-teal">0{index + 1}</span></div>
                <h3 className="mt-6 text-xl font-extrabold text-kizere-deep">{pillar.title === "Professional Support" ? t(pillar.title,pillar.title,"Soutien professionnel") : pillar.title === "Learning Center" ? t(pillar.title,pillar.title,"Centre d’apprentissage") : pillar.title}</h3>
                <p className="mt-3 min-h-[72px] leading-7 text-slate-600">{tr(pillar.description)}</p>
                <div className="mt-5 border-t border-slate-100 pt-4 text-right"><span className="font-extrabold text-kizere-teal transition group-hover:translate-x-1">{tr("Sura igice →")}</span></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="overflow-hidden bg-gradient-to-br from-kizere-deep to-kizere-blue px-5 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[.2em] text-cyan-200">{tr("Uko dufasha")}</p>
            <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">{tr("Intambwe ntoya ishobora gutangiza impinduka.")}</h2>
            <p className="mt-5 leading-8 text-slate-100">{tr("Duhuza amakuru, ibikoresho n'inzira zo gushaka ubufasha kugira ngo umuntu abashe guhitamo intambwe imubereye.")}</p>
            <a href="/her" className="mt-8 inline-flex rounded-xl bg-white px-6 py-3 font-extrabold text-kizere-deep transition hover:bg-cyan-50">{tr("Reba amakuru y'ubufasha →")}</a>
          </div>
          <div className="space-y-4">
            {[["01","Shaka amakuru","Soma amakuru n'ibikoresho byateguwe mu buryo bworoshye."],["02","Hitamo igikubereye","Reba ibice bya E-Kizere bijyanye n'icyo ushaka."],["03","Shaka ubufasha bukwiye","Niba bikenewe, shakisha umuntu wizewe cyangwa serivisi y'inzobere."]].map(([n,t,d]) => <div key={n} className="flex gap-5 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur"><span className="text-2xl font-black text-cyan-200">{n}</span><div><h3 className="font-extrabold">{tr(t)}</h3><p className="mt-1 text-sm leading-6 text-slate-200">{tr(d)}</p></div></div>)}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-5 py-20">
        <div className="mb-10 text-center"><p className="text-sm font-extrabold uppercase tracking-[.2em] text-kizere-teal">{tr("Ibibazo bikunze kubazwa")}</p><h2 className="mt-3 text-3xl font-black text-kizere-deep">{tr("Wamenya iki kuri E-Kizere?")}</h2></div>
        <div className="space-y-3">{faqs.map((item) => <details key={item.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-kizere-teal/40 open:bg-kizere-pale/50"><summary className="cursor-pointer list-none font-extrabold text-kizere-deep">{tr(item.q)}<span className="float-right text-kizere-teal">＋</span></summary><p className="mt-3 leading-7 text-slate-600">{tr(item.a)}</p></details>)}</div>
      </section>

      <section className="bg-kizere-pale px-5 py-14 text-center">
        <h2 className="text-2xl font-black text-kizere-deep md:text-3xl">{tr("Ntugomba kunyura muri byose wenyine.")}</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">{tr("Tangira umenye ibikoresho n'amakuru biri kuri E-Kizere.")}</p>
        <a href="#services" className="mt-6 inline-flex rounded-xl bg-kizere-teal px-6 py-3 font-extrabold text-white shadow transition hover:bg-kizere-deep">{tr("Menya serivisi zacu")}</a>
      </section>

      <footer className="bg-[#062B38] px-5 py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div><a href="/" className="text-2xl font-black">♡ E-Kizere</a><p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">{tr("Ubufasha, kumva n'icyizere. Ahantu ho gushakira amakuru n'inzira z'ubufasha mu Rwanda.")}</p></div>
          <div><h3 className="font-extrabold">{tr("Imiyoboro")}</h3><div className="mt-3 grid gap-2 text-sm text-slate-300"><a href="/her">E-Kizere HER</a><a href="/help-map">Help Map</a><a href="/learning">{t("Learning Center","Learning Center","Centre d’apprentissage")}</a></div></div>
          <div><h3 className="font-extrabold">{tr("Icyitonderwa cy'umutekano")}</h3><p className="mt-3 text-sm leading-6 text-slate-300">{tr("E-Kizere ntisimbura inzobere cyangwa ubutabazi bwihutirwa. Niba uri mu kaga aka kanya, shakisha ahantu hatekanye kandi wegere umuntu wizeye cyangwa inzego z'ubutabazi.")}</p></div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/15 pt-5 text-xs text-slate-400">© {new Date().getFullYear()} E-Kizere. Icyizere gitangirira hano.</div>
      </footer>
    </main>
  );
}
