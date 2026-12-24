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
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const content = (preset ?? input).trim();
    if (!content || loading) return;
    if (content.length > 1200) {
      setError("Ubutumwa burebure cyane. Bugabanye bugere ku nyuguti 1,200.");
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
    <main className="min-h-screen bg-kizere-cream px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm font-bold text-kizere-green hover:underline">
          ← {t("Subira ahabanza","Back to home","Retour à l’accueil")}
        </a>

        <section className="mt-6 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <header className="bg-kizere-forest px-6 py-8 text-white sm:px-9">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85" alt="A young person having a supportive conversation" className="mb-5 h-44 w-full rounded-2xl object-cover sm:h-56" />
            <p className="text-sm font-semibold uppercase tracking-wider text-kizere-mint">E-Kizere</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">AI Companion</h1>
            <p className="mt-3 max-w-xl leading-7 text-kizere-mint">
              {t("Umufasha wo kuganira, gutekereza no kubona amakuru rusange mu buryo bwubaha umuntu.","A respectful companion for conversation, reflection and general information.","Un assistant pour discuter, réfléchir et obtenir des informations générales.")}
            </p>
          </header>

          <div className="space-y-6 px-5 py-7 sm:px-9">
            <div className="rounded-2xl border border-kizere-mint bg-kizere-cream p-4">
              <p className="font-bold text-kizere-forest">{t("Muraho, ikaze muri E-Kizere. ♡","Hello, welcome to E-Kizere. ♡","Bonjour, bienvenue sur E-Kizere. ♡")}</p>
              <p className="mt-2 leading-7 text-gray-700">
                Andika icyo wifuza kuganiraho cyangwa uhitemo ingingo iri hasi. Ntutange amazina yawe,
                aderesi, ijambo ry&apos;ibanga cyangwa andi makuru akuranga.
              </p>
            </div>

            {messages.length === 0 && (
              <div>
                <h2 className="text-lg font-extrabold text-kizere-forest">{t("Watangirira kuri iki?","Where would you like to start?","Par où souhaitez-vous commencer ?")}</h2>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {starters.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => sendMessage(undefined, starter)}
                      disabled={loading}
                      className="rounded-xl border border-gray-200 px-4 py-3 text-left text-sm font-semibold text-gray-700 transition hover:border-kizere-green hover:bg-kizere-cream disabled:opacity-50"
                    >
                      {starter}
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
                  Tangira ikiganiro gishya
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
                Ubutumwa bwawe
              </label>
              <textarea
                id="companion-message"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={1200}
                rows={3}
                placeholder="Andika hano... (nturenze inyuguti 1,200)"
                className="w-full resize-y rounded-xl border border-gray-300 p-4 text-sm text-gray-800 outline-none focus:border-kizere-green focus:ring-2 focus:ring-kizere-green/20"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-gray-500">{input.length}/1200</span>
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="rounded-xl bg-kizere-forest px-5 py-3 text-sm font-bold text-white hover:bg-kizere-green disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Tegereza..." : "Ohereza"}
                </button>
              </div>
            </form>

            <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <h2 className="font-extrabold text-amber-950">Icyitonderwa cy&apos;umutekano</h2>
              <p className="mt-2 text-sm leading-6 text-amber-950">
                Iyi serivisi itanga amakuru rusange gusa; ntabwo isuzuma indwara, itanga ubuvuzi
                cyangwa ngo isimbure inzobere. Niba wowe cyangwa undi muntu muri mu kaga ako kanya,
                jya ahantu hatekanye, wegere umuntu wizeye cyangwa inzego z&apos;ubutabazi zo mu gace urimo.
              </p>
              <a href="/her" className="mt-3 inline-block text-sm font-bold text-kizere-forest underline">
                Reba ibigo n&apos;imirongo y&apos;ubufasha →
              </a>
            </section>

            <p className="text-center text-xs leading-5 text-gray-500">
              Ibiganiro byo kuri iyi paji biguma muri browser ukoresha kandi bishobora kuzimira igihe refresh ikozwe. Ubutumwa bwoherezwa kuri serivisi ya AI kugira ngo itange igisubizo. Ntutange amakuru akuranga cyangwa ay’ibanga.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
