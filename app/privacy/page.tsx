"use client";

import { useLanguage } from "../components/Language";

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const sections = [
    {
      title: t("Konti n'amakuru utanga", "Account and information you provide", "Compte et informations fournies"),
      body: t(
        "Iyo wiyandikishije, ushobora gutanga amazina, email n'igitsina wahisemo. Aya makuru akoreshwa mu gukora no gucunga konti yawe; amakuru ajyanye na konti abikwa binyuze muri Supabase. Igitsina ukoresha gifasha kugenzura uburenganzira bwo kugera muri E-Kizere HER.",
        "When you register, you may provide your name, email address and selected gender. These details are used to create and manage your account; account information is handled through Supabase. The gender selection is used to check eligibility for E-Kizere HER.",
        "Lors de votre inscription, vous pouvez fournir votre nom, votre adresse e-mail et le genre choisi. Ces informations servent à créer et gérer votre compte ; les données du compte sont traitées via Supabase. Le genre choisi sert à vérifier l’accès à E-Kizere HER."
      )
    },
    {
      title: t("E-Kizere Community", "E-Kizere Community", "E-Kizere Community"),
      body: t(
        "Iyo utanze igitekerezo cyangwa raporo muri Community, ayo makuru abikwa muri Supabase kugira ngo serivisi ikore kandi ibitekerezo bisuzumwe. Irinde gushyiramo amazina, telefone, aderesi, amafoto cyangwa andi makuru yakuranga cyangwa akaranga undi muntu.",
        "When you submit a post or report in Community, that information is stored through Supabase so the service can operate and posts can be reviewed. Do not include names, phone numbers, addresses, photos or other information that identifies you or someone else.",
        "Lorsque vous publiez un message ou un signalement dans Community, ces informations sont enregistrées via Supabase afin d’assurer le fonctionnement du service et la modération. N’incluez pas de noms, numéros, adresses, photos ou autres informations permettant de vous identifier ou d’identifier quelqu’un."
      )
    },
    {
      title: t("AI Companion", "AI Companion", "AI Companion"),
      body: t(
        "Ubutumwa wandika muri AI Companion, hamwe n'ibice biheruka by'ikiganiro, bwoherezwa kuri Google Gemini kugira ngo itange igisubizo. Ikiganiro kiguma muri browser yawe kandi gishobora kuzimira igihe refresh ikozwe; endpoint ya E-Kizere ntikibika muri Supabase. Google ishobora gutunganya ubutumwa hakurikijwe amategeko yayo. Ntukohereze amazina, aderesi, nimero za telefone cyangwa andi makuru y'ibanga.",
        "Messages you enter in AI Companion, together with recent conversation context, are sent to Google Gemini to generate a reply. The conversation stays in your browser and may disappear when you refresh; E-Kizere's companion endpoint does not save it in Supabase. Google may process messages under its own terms. Do not submit names, addresses, phone numbers or other sensitive details.",
        "Les messages saisis dans AI Companion, ainsi que le contexte récent de la conversation, sont envoyés à Google Gemini pour générer une réponse. La conversation reste dans votre navigateur et peut disparaître lors d’un rechargement ; le point d’accès AI Companion d’E-Kizere ne l’enregistre pas dans Supabase. Google peut traiter les messages selon ses propres conditions. N’envoyez pas de noms, adresses, numéros de téléphone ou autres informations sensibles."
      )
    },
    {
      title: t("Amakuru ya tekiniki", "Technical information", "Informations techniques"),
      body: t(
        "Urubuga rubika ururimi wahisemo muri browser yawe. Serivisi z'ikoranabuhanga zifasha kwakira no gutanga E-Kizere, harimo Vercel na Supabase, zishobora gutunganya amakuru ya tekiniki akenewe kugira ngo urubuga rukore. IP ishobora gukoreshwa mu gihe gito mu kugabanya ubusabe bwinshi kuri AI Companion.",
        "The website stores your language preference in your browser. Technology providers used to host and operate E-Kizere, including Vercel and Supabase, may process technical information needed to run the service. Your IP address may be processed temporarily to rate-limit AI Companion requests.",
        "Le site conserve votre préférence linguistique dans votre navigateur. Les prestataires techniques utilisés pour héberger et faire fonctionner E-Kizere, notamment Vercel et Supabase, peuvent traiter les informations techniques nécessaires au service. Votre adresse IP peut être traitée temporairement pour limiter les requêtes à AI Companion."
      )
    },
    {
      title: t("Umutekano n'uburenganzira bwawe", "Security and your choices", "Sécurité et vos choix"),
      body: t(
        "Nta buryo bwo kuri internet butanga umutekano usesuye cyangwa ibanga ryuzuye. E-Kizere ntisezeranya ko ukoresha urubuga utamenyekana burundu. Ushobora kutwandikira ukabaza amakuru ajyanye na konti yawe cyangwa ugasaba ko asibwa; ibyifuzo bisuzumwa hakurikijwe amakuru dushobora kugenzura n'amategeko akurikizwa. Amakuru yatunganyijwe n'abandi batanga serivisi ashobora kugengwa n'amategeko yabo.",
        "No online service can guarantee complete security or absolute confidentiality. E-Kizere does not promise that use of the platform is fully anonymous. You may contact us with questions about your account information or to request deletion; requests are reviewed based on the information we can verify and applicable requirements. Information processed by third-party providers may also be subject to their own terms.",
        "Aucun service en ligne ne peut garantir une sécurité totale ni une confidentialité absolue. E-Kizere ne promet pas une utilisation entièrement anonyme. Vous pouvez nous contacter pour poser des questions sur les données de votre compte ou demander leur suppression ; les demandes sont examinées selon les informations que nous pouvons vérifier et les obligations applicables. Les données traitées par des prestataires tiers peuvent également être soumises à leurs propres conditions."
      )
    }
  ];

  return (
    <main className="min-h-screen bg-[#F5FFFE] px-5 py-14 text-[#264653] md:py-20">
      <div className="mx-auto max-w-5xl">
        <header className="border-b-4 border-[#2A9D8F] bg-[#264653] px-7 py-9 text-white md:px-12 md:py-12">
          <p className="text-xs font-black uppercase tracking-[.2em] text-[#74D3CE]">E-Kizere · Privacy</p>
          <h1 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">{t("Politiki y'ibanga", "Privacy Policy", "Politique de confidentialité")}</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[#D1F4F2]">
            {t("Uko E-Kizere ikoresha kandi irinda amakuru yawe. Soma ibi bisobanuro mbere yo gusangiza urubuga amakuru yawe.", "How E-Kizere uses and handles your information. Read this before sharing information with the platform.", "Comment E-Kizere utilise et traite vos informations. Lisez ces explications avant de partager des informations avec la plateforme.")}
          </p>
        </header>

        <div className="mt-8 divide-y divide-[#D1F4F2] border-y border-[#D1F4F2] bg-white">
          {sections.map((section, index) => (
            <section key={section.title} className="grid gap-4 px-5 py-7 sm:grid-cols-[64px_1fr] sm:px-8 md:py-9">
              <span className="text-sm font-black tracking-[.18em] text-[#2A9D8F]">0{index + 1}</span>
              <div>
                <h2 className="text-xl font-extrabold md:text-2xl">{section.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-[#527078] md:text-base">{section.body}</p>
              </div>
            </section>
          ))}
        </div>

        <section className="mt-8 border-l-4 border-[#74D3CE] bg-[#D1F4F2] px-6 py-7 md:px-8">
          <h2 className="text-xl font-extrabold">{t("Ukeneye kutwandikira?", "Questions or data requests?", "Questions ou demandes concernant vos données ?")}</h2>
          <p className="mt-3 text-sm leading-7 text-[#45656B]">
            {t("Twandikire kugira ngo ubaze ibijyanye n'amakuru yawe cyangwa usabe ko asibwa. Ntukohereze amakuru y'ibanga muri email cyangwa kuri telefone utabanje kwemeza ko ari ngombwa.", "Contact us with questions about your information or to request deletion. Do not send sensitive details by email or phone unless necessary.", "Contactez-nous pour toute question sur vos données ou pour demander leur suppression. N’envoyez pas d’informations sensibles par e-mail ou téléphone sauf si nécessaire.")}
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-bold">
            <a href="mailto:festuskabayiza@gmail.com" className="underline underline-offset-4">festuskabayiza@gmail.com</a>
            <a href="tel:+250794555898" className="underline underline-offset-4">0794555898</a>
          </div>
        </section>

        <p className="mt-6 text-xs leading-6 text-[#60777D]">
          {t("E-Kizere ntisimbura ubuvuzi, ubujyanama bw'inzobere cyangwa ubutabazi bwihutirwa.", "E-Kizere does not replace healthcare, professional counselling or emergency services.", "E-Kizere ne remplace pas les soins de santé, le conseil professionnel ou les services d’urgence.")}
        </p>
      </div>
    </main>
  );
}
