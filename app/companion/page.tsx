"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../components/Language";

type Message = { role: "user" | "assistant"; content: string };
type CompanionMode = "vent" | "calm" | "next-step";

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
  const [crisis, setCrisis] = useState(false);
  const [mode, setMode] = useState<CompanionMode>("vent");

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
    setCrisis(false);
    setLoading(true);

    try {
      const response = await fetch("/api/companion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-8), lang, mode }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Ntibyashobotse kubona igisubizo.");
      if (data.crisis === true) {
        setCrisis(true);
        return;
      }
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
        <Link href="/" className="text-sm font-bold text-kizere-green hover:underline">
          ← {t("Subira ahabanza","Back to home","Retour à l’accueil")}
        </Link>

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
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
              <strong>{t("Icyitonderwa:","Important:","Important :")}</strong>{" "}
              {t("E-Kizere Companion ni AI igufasha kuganira no gutekereza; si therapist cyangwa inzobere mu buvuzi. Ntisuzuma indwara kandi ntisimbura ubufasha bw'umuntu. Mu kaga ako kanya hamagara 112 cyangwa 912.","E-Kizere Companion is an AI for conversation and reflection, not a therapist or medical professional. It does not diagnose and cannot replace human support. For immediate danger call 112 or 912.","E-Kizere Companion est une IA de conversation, pas un thérapeute ni un professionnel de santé. Elle ne pose pas de diagnostic et ne remplace pas une aide humaine. En cas de danger immédiat, appelez le 112 ou le 912.")}
            </div>
            <div className="rounded-2xl border border-kizere-mint bg-gradient-to-br from-kizere-cream to-white p-5 shadow-sm">
              <p className="font-bold text-kizere-forest">{t("Muraho, ikaze muri E-Kizere. ♡","Hello, welcome to E-Kizere. ♡","Bonjour, bienvenue sur E-Kizere. ♡")}</p>
              <p className="mt-2 leading-7 text-gray-700">
                {t("Andika icyo wifuza kuganiraho cyangwa uhitemo ingingo iri hasi. Ntutange amazina yawe, aderesi, ijambo ry’ibanga cyangwa andi makuru akuranga.","Write about what you want to discuss or choose a topic below. Do not share names, addresses, passwords or identifying information.","Écrivez ce dont vous souhaitez parler ou choisissez un sujet ci-dessous. Ne partagez pas de noms, adresses, mots de passe ou informations personnelles.")}
              </p>
            </div>

            <section aria-label={t("Uburyo bwo kuganira","Conversation modes","Modes de conversation")} className="space-y-3">
              <h2 className="text-sm font-extrabold text-kizere-forest">{t("Hitamo uko wifuza gufashwa","Choose how you want support","Choisissez le type de soutien souhaité")}</h2>
              <div className="grid grid-cols-3 gap-2">
                {([
                  ["vent", t("Kumva gusa","Just listen","Écouter"), t("Vuga uko umeze","Share what is on your mind","Exprimez-vous")],
                  ["calm", t("Gutuza","Calm","Se calmer"), t("Guhumeka buhoro","Breathe gently","Respirer doucement")],
                  ["next-step", t("Intambwe ikurikira","Next step","Prochaine étape"), t("Gahunda nto","One small plan","Un petit plan")]
                ] as const).map(([value,label,description]) => (
                  <button key={value} type="button" onClick={() => setMode(value)} aria-pressed={mode === value}
                    className={`rounded-xl border px-3 py-3 text-left transition ${mode === value ? "border-kizere-green bg-kizere-mint/60 text-kizere-forest ring-2 ring-kizere-green/20" : "border-kizere-mint bg-white text-gray-600"}`}>
                    <span className="block text-sm font-extrabold">{label}</span>
                    <span className="mt-1 block text-xs">{description}</span>
                  </button>
                ))}
              </div>
            </section>
            {messages.length === 0 && (

              <div>
                <h2 className="text-lg font-extrabold text-kizere-forest">{t("Watangirira kuri iki?","Where would you like to start?","Par où souhaitez-vous commencer ?")}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    t("Ndi stressed","I feel stressed","Je suis stressé(e)"),
                    t("Ntegereje results","I am waiting for results","J’attends mes résultats"),
                    t("Nta kazi mfite","I do not have a job","Je n’ai pas de travail"),
                    t("Numva ndi wenyine","I feel lonely","Je me sens seul(e)")
                  ].map((prompt) => <button key={prompt} type="button" onClick={() => sendMessage(undefined, prompt)} disabled={loading}
                    className="rounded-full border border-kizere-mint bg-kizere-cream px-3 py-2 text-xs font-bold text-kizere-forest disabled:opacity-50">{prompt}</button>)}
                </div>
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

            {crisis && (
              <section role="alert" aria-live="assertive" className="rounded-2xl border-2 border-red-300 bg-red-50 p-5 text-red-950">
                <h2 className="text-lg font-black">{t("Ukeneye ubufasha bw'umuntu nonaha","You deserve immediate human support","Vous méritez une aide humaine immédiate")}</h2>
                <p className="mt-2 text-sm leading-6">{t("Niba ushobora kuba wakwiyambura ubuzima cyangwa ukikomeretsa, ntugume wenyine. Jya kure y'ibintu byakugirira nabi niba bishoboka, wegere umuntu wizeye umusabe kugumana nawe. Mu kaga ako kanya hamagara 112; niba ukeneye ambulance hamagara 912. Ushobora guhamagara 114 kugira ngo ubone amakuru ajyanye n'ubuzima. 116 ni Child Help Line igenewe abana n'ibibazo byo kurengerwa kw'abana.","If you may harm yourself, please do not stay alone. Move away from anything you could use to hurt yourself if safe, and ask someone you trust to stay with you. For immediate danger call 112; for an ambulance call 912. Call 114 for health information. 116 is the Child Help Line for child protection concerns.","Si vous risquez de vous faire du mal, ne restez pas seul. Éloignez-vous de tout objet dangereux si possible et demandez à une personne de confiance de rester avec vous. En cas de danger immédiat, appelez le 112 ; pour une ambulance, le 912. Le 114 fournit des informations sanitaires. Le 116 est la ligne d'aide aux enfants.")}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href="tel:112" className="rounded-xl bg-red-800 px-4 py-3 text-sm font-black text-white">112 · {t("Ubutabazi","Emergency","Urgences")}</a>
                  <a href="tel:912" className="rounded-xl bg-red-800 px-4 py-3 text-sm font-black text-white">912 · Ambulance</a>
                  <a href="tel:114" className="rounded-xl border border-red-400 px-4 py-3 text-sm font-bold text-red-950">114 · {t("Amakuru y'ubuzima","Health information","Informations sanitaires")}</a>
                </div>
                <p className="mt-3 text-xs leading-5">{t("Niba udashobora guhamagara, saba umuntu uri hafi yawe kuguhamagirira cyangwa kuguherekeza ku bitaro. E-Kizere ntishobora kohereza ubutabazi cyangwa kugusuzuma.","If you cannot call, ask someone nearby to call or accompany you to a health facility. E-Kizere cannot dispatch emergency help or assess your condition.","Si vous ne pouvez pas appeler, demandez à quelqu'un à proximité d'appeler ou de vous accompagner dans un établissement de santé. E-Kizere ne peut pas envoyer de secours ni évaluer votre état.")}</p>
              </section>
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
