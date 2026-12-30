"use client";

import Link from "next/link";
import SignOutButton from "@/components/sign-out-button";
import { LanguageSelect, useLanguage } from "../components/Language";

type DashboardContentProps = { displayName: string; showHer: boolean };

const services = [
  { number: "01", title: ["E-Kizere Community", "E-Kizere Community", "Communauté E-Kizere"], subtitle: ["Sangira ibitekerezo, wumve abandi, kandi ubone ko utari wenyine.", "Share your thoughts, listen to others and remember you are not alone.", "Partagez vos idées, écoutez les autres et rappelez-vous que vous n’êtes pas seul."], href: "/community", image: "/images/services/friendship.jpg", imageAlt: ["Inshuti zifashanya", "Friends supporting each other", "Des amis qui se soutiennent"], action: ["Jya muri Community", "Visit Community", "Accéder à la communauté"] },
  { number: "02", title: ["E-Kizere HER", "E-Kizere HER", "E-Kizere HER"], subtitle: ["Ahantu hihariye hibanda ku mibereho n'ubuzima bw'abakobwa n'abagore bakiri bato.", "A dedicated space focused on the wellbeing and lives of girls and young women.", "Un espace dédié au bien-être et à la vie des filles et des jeunes femmes."], href: "/her", image: "/images/services/her.jpg", imageAlt: ["Abagore bahagararanye icyizere", "Women standing together with confidence", "Des femmes solidaires et confiantes"], action: ["Fungura HER", "Open HER", "Ouvrir HER"] },
  { number: "03", title: ["AI Companion", "AI Companion", "Assistant IA"], subtitle: ["Ganira n'umufasha wa AI ugufasha gutekereza no gusobanukirwa uko wiyumva.", "Talk with an AI companion that helps you reflect and understand how you feel.", "Échangez avec un compagnon IA qui vous aide à réfléchir et à comprendre vos émotions."], href: "/companion", image: "/images/services/ai-companion.jpg", imageAlt: ["Urubyiruko ruganira", "Young people talking and listening", "Des jeunes qui échangent et s’écoutent"], action: ["Tangira kuganira", "Start a conversation", "Commencer à discuter"] },
  { number: "04", title: ["Help Map", "Help Map", "Carte d’aide"], subtitle: ["Reba ahantu ushobora gushakira ubufasha n'inkunga mu Rwanda.", "Find places where you can access support across Rwanda.", "Trouvez des lieux où accéder à du soutien au Rwanda."], href: "/help-map", image: "/images/services/help-map.jpg", imageAlt: ["Umujyi wa Kigali", "Kigali city view", "Vue de la ville de Kigali"], action: ["Reba ikarita", "View the map", "Voir la carte"] },
  { number: "05", title: ["Professional Support", "Professional Support", "Soutien professionnel"], subtitle: ["Shaka amakuru ajyanye no kubona ubufasha bw'abanyamwuga.", "Explore information on how to reach qualified professionals.", "Découvrez comment accéder à des professionnels qualifiés."], href: "/professional-support", image: "/images/services/support.jpg", imageAlt: ["Abantu bafashanya", "People supporting one another", "Des personnes qui s’entraident"], action: ["Shaka ubufasha", "Find support", "Trouver du soutien"] },
  { number: "06", title: ["Learning Center", "Learning Center", "Centre d’apprentissage"], subtitle: ["Soma kandi wige ku buzima bwo mu mutwe, kwiyitaho no kubaka icyizere.", "Learn about mental wellbeing, self-care and building hope.", "Informez-vous sur le bien-être mental, le soin de soi et l’espoir."], href: "/learning", image: "/images/services/learning.jpg", imageAlt: ["Umuntu uri kwiga mu isomero", "A young person studying in a library", "Une jeune personne qui étudie à la bibliothèque"], action: ["Tangira kwiga", "Start learning", "Commencer à apprendre"] },
];

export default function DashboardContent({ displayName, showHer }: DashboardContentProps) {
  const { lang } = useLanguage();
  const index = lang === "en" ? 1 : lang === "fr" ? 2 : 0;
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const visibleServices = services.filter((service) => service.href !== "/her" || showHer);

  return (
    <main className="min-h-screen bg-[#F5FFFE]">
      <header className="sticky top-0 z-40 border-b border-[#D1F4F2] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2.5" aria-label="E-Kizere dashboard">
            <span className="grid h-10 w-10 place-items-center overflow-hidden bg-white"><img src="/images/log.png" alt="" className="h-10 w-10 object-contain" /></span>
            <span className="text-xl font-black tracking-tight text-[#264653]">E-Kizere</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-[#527078] sm:block">{t("Konti yanjye", "My account", "Mon compte")}</span>
            <LanguageSelect />
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <section className="relative overflow-hidden border-l-4 border-[#74D3CE] bg-[#264653] px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A9E8DF]">{t("Aho utangirira", "Your starting point", "Votre point de départ")}</p>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{t("Muraho", "Hello", "Bonjour")}, {displayName || t("Nshuti", "friend", "ami")}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              {t("E-Kizere ni urubuga rugamije guteza imbere imyumvire myiza ku buzima bwo mu mutwe, guha abantu icyizere no kubafasha kubona inkunga n'ubufasha igihe babikeneye. Ni ahantu umuntu ashobora kwisanzura, kumva ko atari wenyine no kubona inzira imufasha gukomeza ubuzima afite icyizere.", "E-Kizere promotes mental health awareness, hope and support. It helps people find information, encouragement and pathways to support when they need them. It is a place to feel heard, know you are not alone and find a way forward.", "E-Kizere promeut la sensibilisation à la santé mentale, l’espoir et le soutien. La plateforme aide chacun à trouver des informations, des encouragements et des voies d’accès à l’aide nécessaire. C’est un espace où l’on peut être écouté, se sentir moins seul et trouver une voie pour avancer.")}
            </p>
            <a href="#serivisi" className="mt-7 inline-flex items-center gap-2 bg-white px-5 py-3 font-bold text-[#264653] transition hover:bg-[#D1F4F2]">
              {t("Reba serivisi zose", "Explore all services", "Voir tous les services")} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="serivisi" className="scroll-mt-24 pt-10 sm:pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#2A9D8F]">{t("Serivisi za E-Kizere", "E-Kizere services", "Services E-Kizere")}</p>
              <h2 className="mt-2 text-2xl font-black text-[#264653] sm:text-3xl">{t("Hitamo ubufasha ukeneye", "Choose the support you need", "Choisissez le soutien dont vous avez besoin")}</h2>
              <p className="mt-2 max-w-2xl leading-6 text-[#60777D]">{t("Serivisi zose uzisanga hano. Hitamo aho wifuza gutangirira.", "All services are available here. Choose where you would like to begin.", "Tous les services sont réunis ici. Choisissez par où vous souhaitez commencer.")}</p>
            </div>
            <span className="text-sm font-semibold text-[#527078]">{t("Serivisi", "Services", "Services")} {visibleServices.length}</span>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleServices.map((service) => (
              <article key={service.href} className="group flex min-h-[245px] flex-col border border-[#D1F4F2] bg-white p-5 transition-colors duration-200 hover:border-[#2A9D8F]">
                <img src={service.image} alt={service.imageAlt[index]} className="mb-5 h-44 w-full object-cover" loading="lazy" />
                <div className="flex items-center justify-between border-b border-[#D1F4F2] pb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2A9D8F]">{t("Serivisi", "Service", "Service")}</span>
                  <span className="text-xs font-bold tracking-widest text-[#789096]">{service.number}</span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#264653]">{service.title[index]}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#60777D]">{service.subtitle[index]}</p>
                <Link href={service.href} className="mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-[#2A9D8F] py-2 text-sm font-bold text-[#176E67] transition-colors hover:text-[#264653]">
                  {service.action[index]} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="border border-[#D1F4F2] bg-white p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="h-1 w-8 bg-[#2A9D8F]" aria-hidden="true" />
              <div>
                <h2 className="font-extrabold text-[#264653]">{t("Wibuke ibi", "Remember", "À retenir")}</h2>
                <p className="text-sm text-[#789096]">{t("Ubutumwa bwa E-Kizere", "A message from E-Kizere", "Un message d’E-Kizere")}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#60777D]">
              {t("Ntugomba guhangana na buri kibazo wenyine. Gutabaza no kuganira n'umuntu wizeye ni intambwe ikomeye. E-Kizere igufasha kumenya aho watangirira.", "You do not have to face every challenge alone. Reaching out and talking with someone you trust can be an important step. E-Kizere helps you find a place to begin.", "Vous n’avez pas à affronter chaque difficulté seul. Demander de l’aide et parler à une personne de confiance peut être une étape importante. E-Kizere vous aide à trouver par où commencer.")}
            </p>
          </div>
          <div className="border-t-4 border-[#2A9D8F] bg-[#D1F4F2] p-6 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-[#176E67]">{t("Ukeneye ubufasha?", "Need support?", "Besoin de soutien ?")}</p>
            <h2 className="mt-2 text-xl font-black text-[#264653]">{t("Ntutegereze igihe kirekire.", "You do not have to wait.", "N’attendez pas trop longtemps.")}</h2>
            <p className="mt-2 text-sm leading-6 text-[#45656B]">{t("Sura Professional Support kugira ngo urebe amakuru ajyanye no gushaka ubufasha bw'umuntu w'umwuga.", "Visit Professional Support to learn how to reach a qualified professional.", "Consultez Soutien professionnel pour savoir comment joindre un professionnel qualifié.")}</p>
            <Link href="/professional-support" className="mt-5 inline-flex items-center gap-2 font-extrabold text-[#176E67] hover:underline">
              {t("Shaka ubufasha", "Find support", "Trouver du soutien")} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
