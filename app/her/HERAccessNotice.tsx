"use client";

import Link from "next/link";
import { useLanguage } from "../components/Language";

type Status = "signed-out" | "denied" | "error";

export default function HERAccessNotice({ status }: { status: Status }) {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const title = status === "signed-out"
    ? t("Banza winjire muri konti yawe.", "Please log in first.", "Veuillez d’abord vous connecter.")
    : status === "error"
      ? t("Ntitwashoboye kugenzura konti yawe.", "We could not verify your account.", "Impossible de vérifier votre compte.")
      : t("Nta burenganzira ufite bwo kwinjira muri HER.", "You are not eligible to access HER.", "Vous n’êtes pas autorisé à accéder à HER.");
  const description = status === "signed-out"
    ? t("HER igenewe abagore n'abakobwa bafite konti. Injira kugira ngo tugenzure uburenganzira bwawe.", "HER is for women and girls with an account. Log in so we can check your access.", "HER est réservé aux femmes et aux filles disposant d’un compte. Connectez-vous pour vérifier votre accès.")
    : status === "error"
      ? t("Ntitwashoboye kugenzura amakuru ya konti yawe. Ongera ugerageze nyuma.", "We could not verify your account details. Please try again later.", "Nous n’avons pas pu vérifier les informations de votre compte. Veuillez réessayer plus tard.")
      : t("Iki gice kigenewe abagore n'abakobwa. Konti zigaragaza ko ari iz'abagabo cyangwa zidafite igitsina zanditse ntizihabwa uburenganzira.", "This section is for women and girls. Accounts marked male or with no recorded gender are denied access.", "Cette section est réservée aux femmes et aux filles. Les comptes indiqués comme masculins ou sans genre enregistré sont refusés.");
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#264653] px-5 py-12 text-white">
      <section className="w-full max-w-xl border border-[#D1F4F2] bg-white p-8 text-center text-[#264653] md:p-12" aria-labelledby="her-access-title">
        <p className="text-xs font-black uppercase tracking-[.22em] text-[#2A9D8F]">E-Kizere HER · Women &amp; Girls Only</p>
        <h1 id="her-access-title" className="mt-5 text-3xl font-black leading-tight md:text-4xl">{title}</h1>
        <p className="mt-5 text-base leading-7 text-[#527078]">{description}</p>
        <div className="mt-7 border-l-4 border-[#74D3CE] bg-[#F5FFFE] p-4 text-left text-sm leading-6 text-[#45656B]">
          <strong>{t("Icyitonderwa cy'ibanga:", "Privacy notice:", "Avis de confidentialité :")}</strong>{" "}
          {t("Igitsina wahisemo muri signup kibikwa mu makuru ya konti yawe kandi ntikigaragazwa ku mugaragaro. Igenzura rishingira ku makuru watanze; si igenzura ryigenga.", "The gender selected at signup is stored privately in your account and is not public. This check relies on the information you provide; it is not independent verification.", "Le genre choisi lors de l’inscription est conservé de manière privée dans votre compte. Le contrôle repose sur les informations déclarées et n’est pas une vérification indépendante.")}
        </div>
        {status === "signed-out" && <Link href="/login?next=/her" className="mt-7 inline-flex min-h-11 w-full items-center justify-center bg-[#264653] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#2A9D8F]">{t("Injira muri konti", "Log in", "Se connecter")}</Link>}
        {status === "error" && <button type="button" onClick={() => window.location.reload()} className="mt-7 w-full bg-[#264653] px-6 py-4 text-sm font-extrabold text-white">{t("Ongera ugerageze", "Try again", "Réessayer")}</button>}
        <Link href="/" className="mt-5 inline-flex min-h-11 items-center justify-center text-sm font-bold text-[#264653] underline underline-offset-4">{t("Subira ku rubuga rw'ibanze", "Return to homepage", "Retour à l’accueil")}</Link>
      </section>
    </main>
  );
}
