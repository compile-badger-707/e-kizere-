"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "../components/Language";

type Message = { role: "user" | "assistant"; content: string };

const starters = [
  "Ndashaka kuvuga uko merewe.",
  "Mfasha gutekereza ku buryo natuzamo.",
  "Mfite ikibazo mu mibanire.",
  "Nkeneye amakuru rusange.",
  "Nkeneye umuntu wampa ubufasha.",
];

export default function CompanionPage() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const translatedStarters = lang === "en" ? ["I want to talk about how I feel.", "Help me think about how to calm down.", "I have a relationship problem.", "I need general information.", "I need someone to support me."] : lang === "fr" ? ["Je veux parler de ce que je ressens.", "Aidez-moi à trouver comment me calmer.", "J’ai un problème relationnel.", "J’ai besoin d’informations générales.", "J’ai besoin de soutien."] : starters;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const content = (preset ?? input).trim();
    if (!content || loading) return;
    if (content.length > 1200) {
      setError(t("Ubutumwa burebure cyane.","Your message is too long.","Votre message est trop long."));
      return;
    }

    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/companion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-8), lang }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Ntibyashobotse kubona igisubizo.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Habaye ikibazo. Ongera ugerageze.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-kizere-mint/50 via-kizere-cream to-white px-4 py-8 sm:px-6 sm:py-12">
      <div className="relative mx-auto max-w-3xl animate-kizere-in">
        <a href="/" className="text-sm font-bold text-kizere-green hover:underline">
          ← {t("Subira ahabanza","Back to home","Retour à l’accueil")}
        </a>

        <section className="mt-6 overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-2xl shadow-kizere-forest/10 ring-1 ring-kizere-green/10">
          <header className="relative bg-gradient-to-br from-kizere-forest via-[#245B60] to-kizere-green px-6 py-9 text-white sm:px-9 sm:py-10">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85" alt="A young person having a supportive conversation" className="mb-6 h-48 w-full rounded-2xl object-cover shadow-lg ring-1 ring-white/20 sm:h-60" />
            <p className="text-sm font-semibold uppercase tracking-wider text-kizere-mint">E-Kizere</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">AI Companion</h1>
            <p className="mt-3 max-w-xl leading-7 text-kizere-mint">
              {t("Umufasha wo kuganira, gutekereza no kubona amakuru rusange mu buryo bwubaha umuntu.","A respectful companion for conversation, reflection and general information.","Un assistant pour discuter, réfléchir et obtenir des informations générales.")}
            </p>
          </header>

          <div className="space-y-6 px-5 py-7 sm:px-9">
            <div className="rounded-2xl border border-kizere-mint bg-gradient-to-br from-kizere-cream to-white p-5 shadow-sm">
              <p className="font-bold text-kizere-forest">{t("Muraho, ikaze muri E-Kizere. ♡","Hello, welcome to E-Kizere. ♡","Bonjour, bienvenue sur E-Kizere. ♡")}</p>
              <p className="mt-2 leading-7 text-gray-700">
                {t("Andika icyo wifuza kuganiraho cyangwa uhitemo ingingo iri hasi. Ntutange amazina yawe, aderesi, ijambo ry’ibanga cyangwa andi makuru akuranga.","Write about what you want to discuss or choose a topic below. Do not share names, addresses, passwords or identifying information.","Écrivez ce dont vous souhaitez parler ou choisissez un sujet ci-dessous. Ne partagez pas de noms, adresses, mots de passe ou informations personnelles.")}
              </p>
            </div>

            {messages.length === 0 && (
              <div>
                <h2 className="text-lg font-extrabold text-kizere-forest">{t("Watangirira kuri iki?","Where would you like to start?","Par où souhaitez-vous commencer ?")}</h2>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {starters.map((starter, index) => (
                    <button
                      key={translatedStarters[index]}
                      type="button"
                      onClick={() => sendMessage(undefined, translatedStarters[index])}
                      disabled={loading}
                      className="kizere-card rounded-xl border border-kizere-mint/80 bg-white px-4 py-4 text-left text-sm font-semibold text-kizere-forest shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-kizere-green hover:bg-kizere-cream hover:shadow-md disabled:opacity-50"
                    >
                      {translatedStarters[index]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.length > 0 && (
              <div aria-live="polite" className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`max-w-[92%] rounded-2xl px-4 py-3 leading-7 ${
                      message.role === "user"
                        ? "ml-auto bg-kizere-forest text-white"
                        : "mr-auto border border-kizere-mint bg-kizere-cream text-gray-800"
                    }`}
                  >
                    <p className="mb-1 text-xs font-bold opacity-70">
                      {message.role === "user" ? t("Wowe","You","Vous") : "E-Kizere Companion"}
                    </p>
                    <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                  </div>
                ))}
                {loading && (
                  <div role="status" aria-label="E-Kizere" className="flex items-center gap-2 rounded-2xl border border-[#D1F4F2] bg-[#F5FFFE] px-4 py-3 text-[#264653]">
                    <span className="text-sm font-bold">E-Kizere</span>
                    <span aria-hidden="true" className="flex items-center gap-1">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="h-2 w-2 rounded-full bg-[#2A9D8F] motion-safe:animate-bounce" style={{ animationDelay: `${i * 160}ms` }} />
                      ))}
                    </span>
                  </div>
                )}
              </div>
            )}

            {messages.length > 0 && !loading && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => { setMessages([]); setInput(""); setError(""); }}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-bold text-gray-600 hover:border-kizere-green hover:text-kizere-green"
                >
                  {t("Tangira ikiganiro gishya","Start a new conversation","Commencer une nouvelle conversation")}
                </button>
              </div>
            )}

            {error && (
              <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
                {error}
              </div>
            )}

            <form onSubmit={sendMessage} className="space-y-3">
              <label htmlFor="companion-message" className="block text-sm font-bold text-kizere-forest">
                {t("Ubutumwa bwawe","Your message","Votre message")}
              </label>
              <textarea
                id="companion-message"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={1200}
                rows={3}
                placeholder={t("Andika hano... (nturenze inyuguti 1,200)","Type here... (up to 1,200 characters)","Écrivez ici… (1 200 caractères maximum)")}
                className="w-full resize-y rounded-2xl border border-kizere-mint bg-kizere-cream/40 p-4 text-sm text-gray-800 outline-none transition focus:border-kizere-green focus:bg-white focus:ring-4 focus:ring-kizere-green/10"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-gray-500">{input.length}/1200</span>
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="rounded-xl bg-kizere-forest px-5 py-3 text-sm font-bold text-white hover:bg-kizere-green disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? t("Tegereza...","Please wait...","Patientez…") : t("Ohereza","Send","Envoyer")}
                </button>
              </div>
            </form>

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="font-extrabold text-amber-950">{t("Icyitonderwa cy&apos;umutekano","Safety notice","Avis de sécurité")}</h2>
              <p className="mt-2 text-sm leading-6 text-amber-950">
                {t("Iyi serivisi itanga amakuru rusange gusa; ntabwo isuzuma indwara, itanga ubuvuzi cyangwa ngo isimbure inzobere. Niba uri mu kaga ako kanya, jya ahantu hatekanye, wegere umuntu wizeye cyangwa inzego z’ubutabazi zo mu gace urimo.","This service provides general information, not diagnosis or treatment, and does not replace a professional. If you are in immediate danger, move somewhere safe and contact someone you trust or local emergency services.","Ce service fournit des informations générales, sans diagnostic ni traitement, et ne remplace pas un professionnel. En cas de danger immédiat, mettez-vous en sécurité et contactez une personne de confiance ou les secours locaux.")}
              </p>
              <a href="/her" className="mt-3 inline-block text-sm font-bold text-kizere-forest underline">
                {t("Reba ibigo n&apos;imirongo y&apos;ubufasha →","View support organizations and helplines →","Voir les organismes et lignes d’aide →")}
              </a>
            </section>

            <p className="text-center text-xs leading-5 text-gray-500">
              {t("Ibiganiro byo kuri iyi paji biguma muri browser ukoresha kandi bishobora kuzimira igihe refresh ikozwe. Ubutumwa bwoherezwa kuri serivisi ya AI kugira ngo itange igisubizo. Ntutange amakuru akuranga cyangwa ay’ibanga.","This conversation is kept in your browser and may disappear on refresh. Messages are sent to the AI service to generate replies. Do not share identifying or confidential information.","La conversation reste dans votre navigateur et peut disparaître au rechargement. Les messages sont envoyés au service d’IA pour générer des réponses. Ne partagez pas d’informations personnelles ou confidentielles.")}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
