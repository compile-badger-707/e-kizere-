"use client";
import { useLanguage } from "../components/Language";

import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Resource = {
  id: string;
  category: "Kwiyitaho" | "Umutekano" | "Uburenganzira";
  icon: string;
  title: string;
  summary: string;
  details: string[];
};

const resources: Resource[] = [
  {
    id: "feelings",
    category: "Kwiyitaho",
    icon: "💜",
    title: "Kumenya no kwakira amarangamutima",
    summary: "Kwiyumvisha uko umeze ni intambwe ya mbere yo kwiyitaho.",
    details: [
      "Fata akanya wibaze uti: ubu ndumva meze nte? Gerageza kwita izina iryo ranga mutima utiriwe uricira urubanza.",
      "Niba bishoboka, andika ikintu kimwe cyatumye wumva utyo n'ikintu gito cyagufasha muri aka kanya.",
      "Niba amarangamutima akomeye cyangwa akomeza kukubangamira, kuganira n'umuntu wizeye cyangwa inzobere bishobora kugufasha."
    ]
  },
  {
    id: "self-care",
    category: "Kwiyitaho",
    icon: "🌿",
    title: "Kwiyitaho mu buzima bwa buri munsi",
    summary: "Intambwe ntoya ushobora gutangira, ukurikije ubushobozi n'ibihe urimo.",
    details: [
      "Gerageza kuruhuka no gusinzira bihagije uko bishoboka.",
      "Fata amafunguro n'amazi uko umubiri wawe ubyifuza kandi ubishoboye.",
      "Shaka akanya ko gukora ikintu kigutuza: kugenda, guhumeka buhoro, gusoma cyangwa kuganira n'uwo wizeye.",
      "Kwiyitaho si ukwikunda birenze; ni ukwitaho nk'umuntu ufite agaciro."
    ]
  },
  {
    id: "trusted-person",
    category: "Umutekano",
    icon: "🤝",
    title: "Guhitamo umuntu wizeye",
    summary: "Kugira umuntu ushobora kwegera bishobora kugufasha mu bihe bikomeye.",
    details: [
      "Hitamo umuntu wumva akubaha, akumva kandi utinya ko yagushyira mu kaga.",
      "Mubwire icyo ukeneye: ko akumva gusa, ko aguherekeza cyangwa ko agufasha gushaka serivisi iboneye.",
      "Ntugahatirwe gusangiza umuntu amakuru utiteguye kuvuga. Ushobora gutangira uvuga bike."
    ]
  },
  {
    id: "safety",
    category: "Umutekano",
    icon: "🛡️",
    title: "Gutegura umutekano wawe",
    summary: "Niba hari ikintu kiguhangayikishije ku mutekano, tekereza ku ntambwe zishoboka kandi zitagushyira mu kaga kurushaho.",
    details: [
      "Niba bishoboka, menya ahantu hatekanye ushobora kujya n'umuntu ushobora kwegera.",
      "Niba igikoresho cyawe gishobora kugenzurwa, irinde kubikoresha mu gushaka ubufasha igihe bishobora kukongera ibyago; koresha igikoresho gitekanye niba gihari.",
      "Ntukore ikintu gishobora kongera ibyago kubera gusa ko cyanditse hano. Hitamo icyagufasha mu bihe urimo.",
      "Niba uri mu kaga ako kanya, shaka ahantu hatekanye niba bishoboka kandi wegere inzego z'ubutabazi cyangwa umuntu wizeye."
    ]
  },
  {
    id: "rights",
    category: "Uburenganzira",
    icon: "⚖️",
    title: "Agaciro n'uburenganzira bwawe",
    summary: "Ukwiriye kubahwa no gufatwa mu buryo butarimo ihohoterwa cyangwa ivangura.",
    details: [
      "Ufite agaciro kandi ukwiriye kubahwa mu muryango, ku ishuri, ku kazi no mu bandi bantu.",
      "Niba ushaka kumenya uburenganzira bwawe mu kibazo runaka, shakisha amakuru ku nzego zibifitiye ububasha cyangwa umujyanama wizewe.",
      "Ibisobanuro biri kuri iyi page ni amakuru rusange; si ubujyanama mu by'amategeko."
    ]
  },
  {
    id: "ask-help",
    category: "Uburenganzira",
    icon: "📍",
    title: "Gushaka ubufasha bwizewe",
    summary: "Ntugomba guhangana n'ikibazo cyose wenyine.",
    details: [
      "Ushobora kwegera umuntu mukuru wizeye, umukozi ushinzwe imibereho myiza, inzego z'ubuzima cyangwa umuryango wemewe utanga ubufasha.",
      "Banza ugenzure ko serivisi ugiye kwegera yemewe kandi ko uburyo bwo kuganira na yo butekanye kuri wowe.",
      "E-Kizere iracyategura urutonde rw'ahantu hagenzuwe; nta kigo na kimwe cyemejwe kuri iyi page kugeza ubu."
    ]
  }
];

const translations: Record<string, string[][]> = {"en":[["Recognizing and accepting emotions","Understanding how you feel is a first step in caring for yourself.","Pause and name your feeling without judging it.","If possible, note one cause and one small thing that could help now.","If feelings persist or overwhelm you, talk to someone you trust or a professional."],["Daily self-care","Small steps you can take depending on your resources and circumstances.","Rest and sleep enough when possible.","Eat and drink water as your body needs and circumstances allow.","Try a calming activity: walking, slow breathing, reading or talking to someone you trust.","Self-care means treating yourself as someone who matters."],["Choosing someone you trust","Having someone to turn to can help during difficult times.","Choose someone who respects and listens to you and does not put you at risk.","Tell them whether you need listening, accompaniment or help finding a service.","Share only what you feel ready to share."],["Planning for safety","If you have safety concerns, consider feasible steps that do not increase your risk.","If possible, identify a safe place and someone you can contact.","If your device may be monitored, use a safe one if available when seeking help.","Avoid steps that could increase danger; choose what is safe in your circumstances.","In immediate danger, move somewhere safe if possible and contact local emergency services or a trusted person."],["Your dignity and rights","You deserve respect and freedom from abuse and discrimination.","You deserve respect at home, school, work and elsewhere.","For advice about a specific issue, contact relevant authorities or a trusted adviser.","This page provides general information, not legal advice."],["Finding reliable support","You do not have to face every problem alone.","Consider a trusted adult, social worker, health service or recognized support organization.","Check that the service is legitimate and safe for you to contact.","E-Kizere is still preparing its verified directory; no facility has yet been verified on this page."]],"fr":[["Reconnaître et accepter ses émotions","Comprendre ce que vous ressentez est un premier pas pour prendre soin de vous.","Faites une pause et nommez votre émotion sans la juger.","Si possible, notez une cause et un petit geste qui pourrait aider maintenant.","Si les émotions persistent ou vous submergent, parlez à une personne de confiance ou à un professionnel."],["Prendre soin de soi au quotidien","De petits gestes adaptés à vos moyens et à votre situation.","Reposez-vous et dormez suffisamment si possible.","Mangez et buvez selon vos besoins et vos possibilités.","Essayez une activité apaisante : marcher, respirer lentement, lire ou parler à une personne de confiance.","Prendre soin de soi, c’est reconnaître sa propre valeur."],["Choisir une personne de confiance","Avoir quelqu’un vers qui se tourner peut aider dans les moments difficiles.","Choisissez une personne qui vous respecte, vous écoute et ne vous met pas en danger.","Dites-lui si vous souhaitez être écouté, accompagné ou aidé à trouver un service.","Ne partagez que ce que vous êtes prêt à partager."],["Préparer sa sécurité","En cas de souci de sécurité, envisagez des mesures possibles qui n’augmentent pas le risque.","Si possible, repérez un lieu sûr et une personne à contacter.","Si votre appareil peut être surveillé, utilisez-en un sûr si possible pour chercher de l’aide.","Évitez les gestes qui pourraient accroître le danger ; choisissez ce qui est sûr dans votre situation.","En cas de danger immédiat, mettez-vous en sécurité si possible et contactez les secours locaux ou une personne de confiance."],["Votre dignité et vos droits","Vous méritez le respect et d’être à l’abri des violences et discriminations.","Vous méritez le respect en famille, à l’école, au travail et ailleurs.","Pour une question précise, contactez les autorités compétentes ou un conseiller de confiance.","Cette page fournit des informations générales, pas des conseils juridiques."],["Trouver un soutien fiable","Vous n’avez pas à affronter chaque problème seul.","Envisagez un adulte de confiance, un travailleur social, un service de santé ou une organisation reconnue.","Vérifiez que le service est légitime et que le contacter est sûr pour vous.","E-Kizere prépare encore son répertoire vérifié ; aucun établissement n’est encore vérifié sur cette page."]]};
const categories = ["Byose", "Kwiyitaho", "Umutekano", "Uburenganzira"] as const;
type Category = (typeof categories)[number];

export default function HerPage() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const localized = useMemo(() => resources.map((r,i) => { if (lang === "rw") return r; const v = translations[lang][i]; return {...r, title:v[0], summary:v[1], details:v.slice(2)}; }), [lang]);
  const [category, setCategory] = useState<Category>("Byose");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [showSupportPlan, setShowSupportPlan] = useState(false);
  const [accessStatus, setAccessStatus] = useState<"checking" | "signed-out" | "allowed" | "denied" | "error">("checking");

  useEffect(() => {
    let active = true;
    const checkHerAccess = async () => {
      try {
        const supabase = createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError) throw authError;
        if (!user) {
          if (active) setAccessStatus("signed-out");
          return;
        }
        const { data: profile, error } = await supabase.from("profiles").select("gender").eq("id", user.id).single();
        if (error) throw error;
        if (active) setAccessStatus(profile?.gender === "female" ? "allowed" : "denied");
      } catch {
        if (active) setAccessStatus("error");
      }
    };
    void checkHerAccess();
    return () => { active = false; };
  }, []);

  const filteredResources = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return localized.filter((resource) => {
      const matchesCategory = category === "Byose" || resource.category === category;
      const searchableText = `${resource.title} ${resource.summary} ${resource.category} ${resource.details.join(" ")}`.toLocaleLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query, localized]);

  if (accessStatus !== "allowed") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#264653] via-[#1d3d49] to-[#172c3b] px-5 py-12 text-white">
        <section className="w-full max-w-xl rounded-[2rem] border border-[#74D3CE]/30 bg-white p-8 text-center text-[#264653] shadow-2xl md:p-12" aria-labelledby="her-access-title">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#D1F4F2] text-3xl" aria-hidden="true">💜</div>
          <p className="mt-6 text-xs font-black uppercase tracking-[.22em] text-[#2A9D8F]">E-Kizere HER · Women &amp; Girls Only</p>
          <h1 id="her-access-title" className="mt-3 text-3xl font-black leading-tight md:text-4xl">
            {accessStatus === "checking" ? t("Turimo kugenzura uburenganzira bwawe...", "Checking your access...", "Vérification de votre accès...") : accessStatus === "signed-out" ? t("Banza winjire muri konti yawe.", "Please log in first.", "Veuillez d’abord vous connecter.") : accessStatus === "error" ? t("Ntitwashoboye kugenzura konti yawe.", "We could not verify your account.", "Impossible de vérifier votre compte.") : t("Nta burenganzira ufite bwo kwinjira muri HER.", "You are not eligible to access HER.", "Vous n’êtes pas autorisé à accéder à HER.")}
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-600">
            {accessStatus === "checking" ? t("Tegereza gato...", "Please wait...", "Veuillez patienter...") : accessStatus === "signed-out" ? t("HER iboneka gusa ku bakoresha konti binjiye. Injira cyangwa wiyandikishe kugira ngo tugenzure amakuru ya konti yawe.", "HER is available only to signed-in members. Log in or sign up so we can check your account.", "HER est réservé aux membres connectés. Connectez-vous ou inscrivez-vous pour vérifier votre compte.") : accessStatus === "error" ? t("Ongera ugerageze nyuma.", "Please try again later.", "Veuillez réessayer plus tard.") : t("Iki gice kigenewe abagore n'abakobwa. Konti zigaragaza ko ari iz'abagabo cyangwa zidafite igitsina zanditse ntizihabwa uburenganzira.", "This section is for women and girls. Accounts marked male or with no recorded gender are denied access.", "Cette section est réservée aux femmes et aux filles. Les comptes indiqués comme masculins ou sans genre enregistré sont refusés.")}
          </p>
          <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left text-sm leading-6 text-amber-950">
            <strong>{t("Icyitonderwa cy'ibanga:", "Privacy notice:", "Avis de confidentialité :")}</strong>{" "}
            {t("Igitsina wahisemo muri signup kibikwa mu makuru ya konti yawe kandi ntikigaragazwa ku mugaragaro. Ntidusaba ifoto cyangwa indangamuntu. Igenzura rishingira ku makuru watanze; si igenzura ryigenga.", "The gender selected at signup is stored privately in your account and is not public. We do not request a photo or ID. This check relies on the information you provide; it is not independent verification.", "Le genre choisi lors de l’inscription est conservé de manière privée dans votre compte. Aucune photo ni pièce d’identité n’est demandée. Le contrôle repose sur les informations déclarées et n’est pas une vérification indépendante.")}
          </div>
          {accessStatus === "signed-out" && <Link href="/login?next=/her" className="mt-7 inline-flex w-full justify-center rounded-xl bg-[#264653] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#2A9D8F]">{t("Injira muri konti", "Log in", "Se connecter")}</Link>}
          {accessStatus === "error" && <button type="button" onClick={() => window.location.reload()} className="mt-7 w-full rounded-xl bg-[#264653] px-6 py-4 text-sm font-extrabold text-white">{t("Ongera ugerageze", "Try again", "Réessayer")}</button>}
          <Link href="/" className="mt-4 inline-flex min-h-11 items-center justify-center text-sm font-bold text-[#264653] underline underline-offset-4">{t("Subira ku rubuga rw'ibanze", "Return to homepage", "Retour à l’accueil")}</Link>
        </section>
      </main>
    );
  }



  return (
    <main className="min-h-screen overflow-hidden bg-kizere-cream">


      <section className="relative overflow-hidden bg-gradient-to-br from-kizere-cream via-kizere-mint to-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl animate-kizere-in gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">{t("E-Kizere HER · Inkingi ya kabiri","E-Kizere HER · Pillar two","E-Kizere HER · Deuxième pilier")}</span>
            <div className="mt-7 text-5xl">💜</div>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight text-kizere-forest md:text-6xl">{t("Ahantu abagore n’abakobwa bumvwa, bagashyigikirwa.","A space where women and girls are heard and supported.","Un espace où les femmes et les filles sont écoutées et soutenues.")}</h1>
            <p className="mt-6 text-lg leading-8 text-gray-700">{t("E-Kizere HER igamije guteza imbere umutekano, icyubahiro, ubuzima bwiza n'amahirwe y'abagore n'abakobwa.","E-Kizere HER promotes safety, dignity, well-being and opportunities for women and girls.","E-Kizere HER favorise la sécurité, la dignité, le bien-être et les opportunités des femmes et des filles.")}</p>
          </div>
          <div>
            <PhotoBanner
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1600&q=85"
              alt="Abagore babiri b'Abanyafurika bamwenyura bari kumwe"
              credit="Unsplash"
              creditHref="https://unsplash.com/license"
            />
            <div className="mt-4 rounded-2xl bg-kizere-forest p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-widest text-kizere-mint">{t("Ubutumwa bwacu","Our message","Notre message")}</p>
              <p className="mt-3 text-xl font-bold leading-relaxed">{t("“Ijwi ryawe rifite agaciro. Ukwiriye kubahwa, kumvwa no kugira amahitamo atekanye.”","Your voice matters. You deserve respect, to be heard and to make safe choices.","Votre voix compte. Vous méritez le respect, d’être écoutée et de faire des choix sûrs.")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="max-w-2xl">
          <p className="font-bold uppercase tracking-widest text-kizere-green">{t("Isomere kandi wifashishe","Read and use","Lire et utiliser")}</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">{t("Amakuru n'intambwe z'ingirakamaro","Information and practical steps","Informations et étapes pratiques")}</h2>
          <p className="mt-4 leading-7 text-gray-600">{t("Hitamo icyiciro cyangwa ushakishe ijambo ushaka. Kanda ku ngingo kugira ngo usome ibisobanuro birambuye.","Choose a category or search. Open a topic to read more.","Choisissez une catégorie ou recherchez un sujet. Ouvrez-le pour en savoir plus.")}</p>
        </div>

        <label htmlFor="her-search" className="mt-8 block text-sm font-bold text-kizere-forest">{t("Shakisha ingingo","Search topics","Rechercher un sujet")}</label>
        <input
          id="her-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("Urugero: umutekano, amarangamutima...","E.g. safety, emotions...","Ex. sécurité, émotions…")}
          className="mt-2 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-kizere-green focus:ring-2 focus:ring-kizere-mint"
        />

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Hitamo icyiciro">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-kizere-forest text-white" : "border border-gray-300 bg-white text-kizere-forest hover:border-kizere-green"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-gray-500" aria-live="polite">{t("Habonetse ingingo","Topics found","Sujets trouvés")} {filteredResources.length}.</p>
        <div className="mt-4 space-y-3">
          {filteredResources.map((resource) => {
            const isOpen = openId === resource.id;
            return (
              <article key={resource.id} className="kizere-card overflow-hidden rounded-2xl border border-kizere-mint/80 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : resource.id)}
                  aria-expanded={isOpen}
                  aria-controls={`details-${resource.id}`}
                  className="flex w-full items-start gap-4 p-5 text-left md:p-6"
                >
                  <span className="text-3xl" aria-hidden="true">{resource.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold uppercase tracking-wide text-kizere-green">{resource.category === "Kwiyitaho" ? t("Kwiyitaho","Self-care","Bien-être") : resource.category === "Umutekano" ? t("Umutekano","Safety","Sécurité") : t("Uburenganzira","Rights","Droits")}</span>
                    <span className="mt-1 block text-lg font-bold text-kizere-forest">{resource.title}</span>
                    <span className="mt-2 block leading-6 text-gray-600">{resource.summary}</span>
                  </span>
                  <span className="pt-1 text-xl font-bold text-kizere-green" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div id={`details-${resource.id}`} className="border-t border-gray-100 bg-kizere-cream px-6 py-5">
                    <ul className="list-disc space-y-3 pl-5 leading-7 text-gray-700">
                      {resource.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
          {filteredResources.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <p className="font-bold text-kizere-forest">{t("Nta ngingo ibonetse.","No topics found.","Aucun sujet trouvé.")}</p>
              <p className="mt-2 text-sm text-gray-600">{t("Gerageza irindi jambo cyangwa uhitemo icyiciro cya “Byose”.","Try another term or select All.","Essayez un autre mot ou sélectionnez Tout.")}</p>
              <button type="button" onClick={() => { setQuery(""); setCategory("Byose"); }} className="mt-4 rounded-xl bg-kizere-forest px-4 py-2 text-sm font-bold text-white">{t("Siba ibyo washakishije","Clear search","Effacer la recherche")}</button>
            </div>
          )}
        </div>
      </section>

      <section className="bg-kizere-cream px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-kizere-green">{t("Ubufasha n'ubwitonzi","Support and care","Soutien et bienveillance")}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">{t("Ukeneye kuvugana n'umuntu wagufasha?","Need to talk to someone?","Besoin de parler à quelqu’un ?")}</h2>
            <p className="mt-4 leading-7 text-gray-600">{t("Ntugomba gusobanura ibyakubayeho byose icyarimwe. Ushobora gutangira n'intambwe nto, wihitiyemo umuntu wizeye n'igihe cyakubera gitekanye.","You do not need to explain everything at once. Start with a small step, choosing someone you trust and a safe time.","Vous n’avez pas à tout expliquer d’un coup. Commencez par un petit pas, avec une personne de confiance et au moment qui vous semble sûr.")}</p>
          </div>

          <div className="mt-7 rounded-3xl border border-kizere-mint bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-2xl" aria-hidden="true">🤍</span>
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-kizere-forest">{t("Uburyo bwizewe bwo gutangira","Safe ways to start","Comment commencer en sécurité")}</h3>
            <p className="mt-2 leading-7 text-gray-600">{t("Ushobora guhitamo inzira y'ubufasha ijyanye n'icyo ukeneye. Ntugomba gusobanura ibyakubayeho byose icyarimwe; tangira ku kintu wumva ko gitekanye kandi gikwiye.","Choose the support path that fits your needs. You need not explain everything at once; start with what feels safe and appropriate.","Choisissez le soutien adapté à vos besoins. Vous n’avez pas à tout expliquer d’un coup ; commencez par ce qui vous semble sûr et approprié.")}</p>
            <button
              type="button"
              onClick={() => setShowSupportPlan(!showSupportPlan)}
              aria-expanded={showSupportPlan}
              aria-controls="her-support-plan"
              className="mt-5 rounded-xl bg-kizere-forest px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              {showSupportPlan ? "Hisha intambwe" : "Reba intambwe zagufasha"}
            </button>

            {showSupportPlan && (
              <div id="her-support-plan" className="mt-5 rounded-2xl bg-kizere-cream p-5">
                <ol className="list-decimal space-y-3 pl-5 leading-7 text-gray-700">
                  <li><strong>Tekereza ku mutekano:</strong> hitamo igihe n'igikoresho bidashyira ubuzima bwawe mu kaga. Niba igikoresho cyawe gikurikiranwa, ntugikoreshe gushaka ubufasha igihe byakongera ibyago.</li>
                  <li><strong>Hitamo uwo wizeye:</strong> umuntu wumva ko yakumva, akakubaha kandi atazashyira umutekano wawe mu kaga.</li>
                  <li><strong>Vuga icyo ukeneye:</strong> ushobora kumubwira ko ukeneye kumvwa, kuguherekeza cyangwa kugufasha kugera kuri serivisi iboneye. Ntugomba kuvuga ibirenze ibyo witeguye.</li>
                  <li><strong>Genzura serivisi:</strong> mbere yo gusangiza ikigo amakuru yawe, banza umenye niba cyemewe, uko kirinda amakuru n'uko wakivugisha mu mutekano.</li>
                </ol>
                <p className="mt-4 text-sm leading-6 text-gray-600">{t("Niba uri mu kaga ako kanya, shaka ahantu hatekanye niba bishoboka kandi wegere inzego z'ubutabazi cyangwa umuntu wizeye. Ntutegereze ko E-Kizere itanga ubutabazi bwihutirwa.","If in immediate danger, move somewhere safe if possible and contact emergency services or a trusted person. Do not wait for E-Kizere.","En cas de danger immédiat, mettez-vous en sécurité si possible et contactez les secours ou une personne de confiance. N’attendez pas E-Kizere.")}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-bold uppercase tracking-widest text-kizere-green">{t("Aho wabonera ubufasha","Where to find support","Où trouver du soutien")}</p>
          <h2 className="mt-3 text-3xl font-extrabold text-kizere-forest">{t("Ibigo na serivisi zifasha mu Rwanda","Support organizations in Rwanda","Organismes de soutien au Rwanda")}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-gray-600">{t("Aya ni amakuru y'ibanze twakuye ku mbuga z'inzego za Leta n'ibigo ubwabyo. Hamagara cyangwa ubanze ugenzure serivisi n'igihe ikorera mbere yo kujyayo. E-Kizere ntihagarariye ibi bigo kandi ntigenzura uko buri dosiye yihariye ikurikiranwa.","These basic details come from official and organizational websites. Check services and hours before visiting. E-Kizere does not represent these organizations or oversee individual cases.","Ces renseignements proviennent de sites officiels. Vérifiez les services et horaires avant de vous déplacer. E-Kizere ne représente pas ces organismes et ne supervise pas les dossiers individuels.")}</p>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-kizere-mint bg-kizere-cream p-6">
              <span className="text-2xl" aria-hidden="true">🏥</span>
              <h3 className="mt-3 text-xl font-extrabold text-kizere-forest">Isange One Stop Centre</h3>
              <p className="mt-2 text-sm font-bold text-kizere-green">Ubuvuzi · Ubufasha bwo mu mutwe · Ubutabera · Kurindwa</p>
              <p className="mt-3 leading-7 text-gray-700">{t("Ibigo bya Isange biri ku bitaro by'uturere mu Rwanda kandi bitanga ubufasha buhuriweho ku bahuye n'ihohoterwa rishingiye ku gitsina cyangwa ihohoterwa rikorerwa abana.","Isange centres at district hospitals in Rwanda offer integrated support to survivors of gender-based violence or child abuse.","Les centres Isange des hôpitaux de district au Rwanda offrent un soutien intégré aux victimes de violences basées sur le genre ou envers les enfants.")}</p>
              <p className="mt-4 text-sm font-bold text-kizere-forest"><a href="tel:3029" className="underline decoration-dotted">3029 — Isange One Stop Centre</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:3512" className="underline decoration-dotted">3512 — Kumenyesha ihohoterwa rikorerwa mu rugo cyangwa irishingiye ku gitsina</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:166" className="underline decoration-dotted">166 — Ubutabazi bwihutirwa cyangwa gutanga amakuru ku cyaha</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:116" className="underline decoration-dotted">116 — Kumenyesha ihohoterwa rikorerwa abana</a></p>
              <p className="mt-2 text-xs leading-5 text-gray-600">{t("RIB ivuga ko serivisi za Isange zitangirwa mu bigo 48, amasaha 24 kuri 24 kandi ku buntu.","RIB reports that Isange services are free and available 24 hours a day at 48 centres.","Selon le RIB, les services Isange sont gratuits et disponibles 24 h sur 24 dans 48 centres.")}</p>
              <a href="https://www.rib.gov.rw/contact-us" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-bold text-kizere-green underline">{t("Reba amakuru kuri RIB","Visit RIB","Voir RIB")}</a>
            </article>

            <article className="rounded-2xl border border-kizere-mint bg-kizere-cream p-6">
              <span className="text-2xl" aria-hidden="true">⚖️</span>
              <h3 className="mt-3 text-xl font-extrabold text-kizere-forest">Haguruka</h3>
              <p className="mt-2 text-sm font-bold text-kizere-green">Ubufasha mu mategeko · Ubujyanama bwo mu mutwe</p>
              <p className="mt-3 leading-7 text-gray-700">{t("Haguruka ivuga ko itanga ubufasha mu mategeko ku buntu ku bagore n'abakobwa, harimo inama, kubahagararira, kubohereza ku zindi serivisi n'ubufasha bwo mu mitekerereze.","Haguruka says it offers free legal support to women and girls, including advice, representation, referrals and psychosocial support.","Haguruka indique offrir aux femmes et aux filles une aide juridique gratuite, dont conseil, représentation, orientation et soutien psychosocial.")}</p>
              <p className="mt-4 text-sm font-bold text-kizere-forest"><a href="tel:4311" className="underline decoration-dotted">4311 — Umurongo wa Haguruka</a></p>
              <p className="mt-1 text-sm text-gray-700"><a href="tel:+250788300834" className="underline decoration-dotted">+250 788 300 834</a> · Remera, KG 182 St 19, Kigali</p>
              <a href="https://haguruka.org.rw/legal-aid/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-bold text-kizere-green underline">{t("Soma serivisi za Haguruka","Explore Haguruka services","Voir les services de Haguruka")}</a>
            </article>

            <article className="rounded-2xl border border-kizere-mint bg-kizere-cream p-6 md:col-span-2">
              <span className="text-2xl" aria-hidden="true">🏛️</span>
              <h3 className="mt-3 text-xl font-extrabold text-kizere-forest">Minisiteri y'Uburinganire n'Iterambere ry'Umuryango (MIGEPROF)</h3>
              <p className="mt-2 text-sm font-bold text-kizere-green">Amakuru n'ubufasha ku muryango, abagore, abakobwa n'uburenganzira bw'abana</p>
              <p className="mt-3 leading-7 text-gray-700">{t("MIGEPROF ihuza ibikorwa byo gukumira no kurwanya ihohoterwa rikorerwa abagore, abakobwa n'abana. Urubuga rwayo rutangaza umurongo utishyurwa wo kuyibazaho.","MIGEPROF coordinates efforts to prevent violence against women, girls and children. Its website lists a toll-free contact.","Le MIGEPROF coordonne la prévention des violences envers les femmes, filles et enfants. Son site indique un numéro gratuit.")}</p>
              <p className="mt-4 text-sm font-bold text-kizere-forest"><a href="tel:9059" className="underline decoration-dotted">9059 — Umurongo wa MIGEPROF</a></p>
              <a href="https://www.migeprof.gov.rw/family-promotion-and-child-right-protection" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-bold text-kizere-green underline">{t("Reba amakuru ya MIGEPROF","Visit MIGEPROF","Voir MIGEPROF")}</a>
            </article>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
            <strong>Icyitonderwa cy'umutekano:</strong> Niba uri mu kaga ako kanya, ntutegereze igisubizo cya E-Kizere. Hamagara serivisi iboneye cyangwa wegere ahantu hatekanye n'umuntu wizeye niba bishoboka. Niba telefoni yawe igenzurwa, tekereza niba kuyihamagara cyangwa gusura urubuga bishobora kukongera ibyago.
          </div>
          <p className="mt-4 text-xs leading-5 text-gray-500">Amakuru y'iyi directory yagenzuwe ku mbuga zemewe za RIB, MIGEPROF na Haguruka ku wa 19 Ukuboza 2026. Nimero, aho serivisi zitangirwa n'uko zikora bishobora guhinduka; byemeze mbere yo kuyikoresha. Urutonde ntirurasobanura ko E-Kizere ifitanye amasezerano n'ibi bigo.</p>
        </div>
      </section>

      <section className="bg-white px-5 py-14">
        <div className="mx-auto max-w-5xl rounded-3xl border border-kizere-mint bg-kizere-cream p-7 md:p-10">
          <h2 className="text-2xl font-extrabold text-kizere-forest">{t("Umutekano wawe ni ingenzi","Your safety matters","Votre sécurité compte")}</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-gray-700">
            <li>{t("Ntugasangize amakuru akuranga, aho uba cyangwa ijambo ry'ibanga ku mugaragaro.","Do not publicly share identifying details, your address or passwords.","Ne partagez pas publiquement votre identité, votre adresse ou vos mots de passe.")}</li>
            <li>{t("Niba umuntu agukorera ihohoterwa cyangwa uri mu kaga ako kanya, shaka ahantu hatekanye niba bishoboka, wegere umuntu wizeye cyangwa inzego z'ubutabazi zibishinzwe.","If you face violence or immediate danger, move somewhere safe if possible and contact a trusted person or emergency services.","En cas de violence ou de danger immédiat, mettez-vous en sécurité si possible et contactez une personne de confiance ou les secours.")}</li>
            <li>{t("Niba igikoresho cyawe gishobora kugenzurwa n'undi muntu, koresha igikoresho gitekanye igihe ushaka ubufasha.","If someone may monitor your device, use a safe device when seeking help.","Si quelqu’un peut surveiller votre appareil, utilisez un appareil sûr pour chercher de l’aide.")}</li>
          </ul>
          <p className="mt-6 text-sm leading-6 text-gray-500">Iyi page itanga amakuru rusange gusa; ntabwo isimbura ubufasha bw'inzobere, ubuvuzi, ubujyanama mu by'amategeko cyangwa ubutabazi bwihutirwa. Amakuru y'ibigo n'imibare ya telefoni bizashyirwaho ari uko bimaze kugenzurwa.</p>
        </div>
      </section>

      <footer className="bg-kizere-forest px-5 py-8 text-center text-sm text-white">© {new Date().getFullYear()} E-Kizere. {t("Icyizere gitangirira hano.","Hope starts here.","L’espoir commence ici.")}</footer>
    </main>
  );
}
