"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../components/Language";

type Language = "rw" | "en" | "fr";
type Specialist = { id: string; display_name: string; professional_title: string; bio: string; languages: string[] };
type Slot = { id: string; starts_at: string; ends_at: string };
type Booking = { id: string; status: string; scheduled_start: string; scheduled_end: string; call_type: "voice" | "video"; support_specialists?: { display_name: string; professional_title: string } };
type DailyFrame = { join: (args: Record<string, unknown>) => Promise<void>; leave: () => Promise<void>; destroy: () => void; on: (event: string, callback: () => void) => void };
declare global { interface Window { Daily?: any; DailyIframe?: any; } }

const words = {
  rw: {
    title: "Vugana n’inzobere", intro: "Hitamo inzobere yemejwe, igihe ahari n'uburyo bwo kuganira.",
    choose: "Hitamo inzobere", noSpecialists: "Nta nzobere yemejwe ifite gahunda ziriho ubu. Ongera ugerageze nyuma.",
    language: "Indimi akoresha", bio: "Ibyo agufashamo", time: "Hitamo igihe kiboneka",
    noSlots: "Nta masaha ahari kuri iyi nzobere. Hitamo undi cyangwa ugerageze nyuma.",
    callType: "Uburyo bwo kuganira", voice: "Ijwi gusa", video: "Ijwi na video",
    cameraOff: "Kamera izatangira yazimye.", consent: "Nemeye kuganira n'iyi nzobere kandi nemeye ko ikiganiro kitazafatwa amajwi cyangwa amashusho.",
    book: "Saba gahunda", pending: "Ubusabe bwawe bwoherejwe. Tegereza ko inzobere ibyemeza.",
    waiting: "Icyumba cyo gutegereza", accepted: "Inzobere yemeye gahunda yawe. Ushobora kwinjira mu kiganiro.",
    join: "Injira mu kiganiro", cancel: "Hagarika gahunda", declined: "Inzobere ntiyashoboye kwakira iyi gahunda. Hitamo ikindi gihe cyangwa undi nzobere.",
    cancelled: "Gahunda yahagaritswe.", completed: "Ikiganiro cyarangiye.", callError: "Ntibishobotse gutangiza ikiganiro. Ongera ugerageze cyangwa utwandikire.",
    login: "Banza winjire muri konti yawe kugira ngo usabe gahunda.", loginLink: "Injira",
    loading: "Turimo kuzana inzobere...", back: "Subira kuri Professional Support",
    error: "Hari ikibazo cyabaye. Ongera ugerageze nyuma.", specialistOnly: "Aha ni ah'inzobere zemejwe gusa.",
  },
  en: {
    title: "Talk to a specialist", intro: "Choose a verified specialist, an available time and how you would like to talk.",
    choose: "Choose a specialist", noSpecialists: "No verified specialists have available appointments right now. Please check again later.",
    language: "Languages", bio: "About this specialist", time: "Choose an available time",
    noSlots: "This specialist has no available times. Choose another specialist or try later.",
    callType: "Call type", voice: "Voice only", video: "Voice and video",
    cameraOff: "Your camera starts off.", consent: "I agree to speak with this specialist and understand that the conversation will not be audio or video recorded.",
    book: "Request appointment", pending: "Your request has been sent. Wait for the specialist to accept it.",
    waiting: "Waiting room", accepted: "The specialist accepted your appointment. You can join the conversation.",
    join: "Join conversation", cancel: "Cancel appointment", declined: "The specialist could not accept this appointment. Choose another time or specialist.",
    cancelled: "Appointment cancelled.", completed: "The conversation has ended.", callError: "The call could not start. Please try again or contact us.",
    login: "Sign in to your account before requesting an appointment.", loginLink: "Sign in",
    loading: "Loading specialists...", back: "Back to Professional Support",
    error: "Something went wrong. Please try again.", specialistOnly: "This area is for verified specialists only.",
  },
  fr: {
    title: "Parler à un spécialiste", intro: "Choisissez un spécialiste vérifié, un créneau disponible et votre mode de communication.",
    choose: "Choisir un spécialiste", noSpecialists: "Aucun spécialiste vérifié n'a de rendez-vous disponible actuellement. Réessayez plus tard.",
    language: "Langues", bio: "À propos du spécialiste", time: "Choisir un créneau disponible",
    noSlots: "Ce spécialiste n'a aucun créneau disponible. Choisissez un autre spécialiste ou réessayez plus tard.",
    callType: "Type d'appel", voice: "Audio uniquement", video: "Audio et vidéo",
    cameraOff: "Votre caméra sera désactivée au démarrage.", consent: "J'accepte de parler avec ce spécialiste et comprends que la conversation ne sera pas enregistrée en audio ou vidéo.",
    book: "Demander un rendez-vous", pending: "Votre demande a été envoyée. Attendez l'acceptation du spécialiste.",
    waiting: "Salle d'attente", accepted: "Le spécialiste a accepté votre rendez-vous. Vous pouvez rejoindre la conversation.",
    join: "Rejoindre la conversation", cancel: "Annuler le rendez-vous", declined: "Le spécialiste n'a pas pu accepter ce rendez-vous. Choisissez un autre créneau ou spécialiste.",
    cancelled: "Rendez-vous annulé.", completed: "La conversation est terminée.", callError: "L'appel n'a pas pu démarrer. Réessayez ou contactez-nous.",
    login: "Connectez-vous avant de demander un rendez-vous.", loginLink: "Se connecter",
    loading: "Chargement des spécialistes...", back: "Retour au soutien professionnel",
    error: "Une erreur s'est produite. Veuillez réessayer.", specialistOnly: "Cette section est réservée aux spécialistes vérifiés.",
  },
} as const;

async function readJson(response: Response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "request_failed");
  return body;
}

export default function ProfessionalSupportDemo() {
  const { lang } = useLanguage();
  const language = (["rw", "en", "fr"].includes(lang) ? lang : "rw") as Language;
  const t = words[language];
  const [specialists, setSpecialists] = useState<Specialist[]>([]);
  const [selectedSpecialist, setSelectedSpecialist] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [callType, setCallType] = useState<"voice" | "video">("voice");
  const [consent, setConsent] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [callError, setCallError] = useState(false);
  const [callActive, setCallActive] = useState(false);
  const callContainer = useRef<HTMLDivElement>(null);
  const callFrame = useRef<DailyFrame | null>(null);

  const loadSpecialists = useCallback(async () => {
    setLoading(true);
    try {
      const data = await readJson(await fetch("/api/pro-support/specialists", { cache: "no-store" }));
      setSpecialists(data.specialists ?? []);
    } catch { setError(t.error); }
    finally { setLoading(false); }
  }, [t.error]);

  useEffect(() => { void loadSpecialists(); }, [loadSpecialists]);

  useEffect(() => {
    if (!selectedSpecialist) { setSlots([]); setSelectedSlot(""); return; }
    let cancelled = false;
    setSlots([]);
    setSelectedSlot("");
    fetch(`/api/pro-support/availability?specialistId=${encodeURIComponent(selectedSpecialist)}`, { cache: "no-store" })
      .then(readJson)
      .then((data) => { if (!cancelled) setSlots(data.slots ?? []); })
      .catch(() => { if (!cancelled) setError(t.error); });
    return () => { cancelled = true; };
  }, [selectedSpecialist, t.error]);

  useEffect(() => {
    if (!booking?.id || ["declined", "cancelled", "completed"].includes(booking.status)) return;
    const poll = async () => {
      try {
        const data = await readJson(await fetch(`/api/pro-support/bookings/${booking.id}`, { cache: "no-store" }));
        setBooking(data.booking);
      } catch { /* Keep the waiting room visible during a temporary network interruption. */ }
    };
    const timer = window.setInterval(poll, 5000);
    return () => window.clearInterval(timer);
  }, [booking?.id, booking?.status]);

  useEffect(() => () => {
    if (callFrame.current) {
      void callFrame.current.leave().catch(() => undefined);
      callFrame.current.destroy();
      callFrame.current = null;
    }
  }, []);

  async function requestBooking() {
    setBusy(true); setError("");
    try {
      const data = await readJson(await fetch("/api/pro-support/bookings", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ availabilityId: selectedSlot, callType, consent }),
      }));
      const selected = specialists.find((item) => item.id === selectedSpecialist);
      const slot = slots.find((item) => item.id === selectedSlot);
      setBooking({
        id: data.bookingId, status: "pending",
        scheduled_start: slot?.starts_at || "", scheduled_end: slot?.ends_at || "",
        call_type: callType,
        support_specialists: selected ? { display_name: selected.display_name, professional_title: selected.professional_title } : undefined,
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : "";
      setError(message.includes("Sign in") ? t.login : t.error);
    } finally { setBusy(false); }
  }

  async function cancelBooking() {
    if (!booking) return;
    setBusy(true);
    try {
      await readJson(await fetch(`/api/pro-support/bookings/${booking.id}/cancel`, { method: "POST" }));
      setBooking({ ...booking, status: "cancelled" });
    } catch { setError(t.error); }
    finally { setBusy(false); }
  }

  async function joinCall() {
    if (!booking || !callContainer.current) return;
    setBusy(true); setError(""); setCallError(false);
    try {
      const join = await readJson(await fetch(`/api/pro-support/bookings/${booking.id}/join`, { method: "POST" }));
      if (!window.Daily && !window.DailyIframe) {
        await new Promise<void>((resolve, reject) => {
          const existing = document.querySelector<HTMLScriptElement>('script[data-daily-sdk="true"]');
          if (existing) {
            existing.addEventListener("load", () => resolve(), { once: true });
            existing.addEventListener("error", () => reject(new Error("Daily SDK failed")), { once: true });
          } else {
            const script = document.createElement("script");
            script.src = "https://unpkg.com/@daily-co/daily-js";
            script.crossOrigin = "anonymous";
            script.dataset.dailySdk = "true";
            script.onload = () => resolve();
            script.onerror = () => reject(new Error("Daily SDK failed"));
            document.head.appendChild(script);
          }
        });
      }
      const daily = window.DailyIframe || window.Daily;
      if (!daily?.createFrame) throw new Error("Daily SDK unavailable");
      setCallActive(true);
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      if (!callContainer.current) throw new Error("Call container unavailable");
      const frame = daily.createFrame(callContainer.current, {
        showLeaveButton: true,
        showFullscreenButton: false,
        iframeStyle: { width: "100%", height: "100%", border: "0", minHeight: "560px" },
      });
      callFrame.current = frame;
      frame.on("left-meeting", () => {
        setCallActive(false);
        void fetch(`/api/pro-support/bookings/${booking.id}/end`, { method: "POST" });
        frame.destroy();
        callFrame.current = null;
      });
      await frame.join({ url: join.roomUrl, token: join.token, startVideoOff: true, startAudioOff: false });
    } catch {
      setCallActive(false);
      if (callFrame.current) {
        callFrame.current.destroy();
        callFrame.current = null;
      }
      setCallError(true);
      setError(t.callError);
    } finally { setBusy(false); }
  }

  const selected = specialists.find((item) => item.id === selectedSpecialist);
  const dateLabel = (value: string) => new Intl.DateTimeFormat(language === "rw" ? "rw-RW" : language === "fr" ? "fr-FR" : "en-GB", {
    dateStyle: "medium", timeStyle: "short",
  }).format(new Date(value));

  return (
    <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
      <section className="bg-[#264653] px-5 py-10 text-[#F5FFFE] sm:py-12">
        <div className="mx-auto max-w-4xl">
          <Link href="/professional-support" className="text-sm font-bold text-[#D1F4F2] underline underline-offset-4">← {t.back}</Link>
          <h1 className="mt-6 text-3xl font-black sm:text-4xl">{t.title}</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#D1F4F2]">{t.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-9 sm:py-12">
        {error && <p role="alert" className="mb-5 border-l-4 border-red-500 bg-red-50 p-4 text-sm text-red-900">{error}</p>}
        {loading ? <p className="py-10 text-center text-sm text-[#45656B]">{t.loading}</p> :
          !booking ? specialists.length === 0 ? (
            <div className="border border-[#D1F4F2] bg-white p-7 text-center">
              <h2 className="text-xl font-black">{t.choose}</h2>
              <p className="mt-3 text-sm leading-6 text-[#45656B]">{t.noSpecialists}</p>
            </div>
          ) : (
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-black">{t.choose}</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {specialists.map((item) => (
                    <button key={item.id} type="button" onClick={() => setSelectedSpecialist(item.id)}
                      className={`border-2 bg-white p-5 text-left transition ${selectedSpecialist === item.id ? "border-[#2A9D8F] bg-[#D1F4F2]/50" : "border-[#D1F4F2] hover:border-[#74D3CE]"}`}>
                      <h3 className="text-lg font-black">{item.display_name}</h3>
                      <p className="mt-1 text-sm font-semibold text-[#2A9D8F]">{item.professional_title}</p>
                      <p className="mt-3 text-xs text-[#60777D]">{t.language}: {item.languages?.join(", ") || "—"}</p>
                      {item.bio && <p className="mt-3 text-sm leading-6 text-[#45656B]">{item.bio}</p>}
                    </button>
                  ))}
                </div>
              </div>
              {selected && (
                <div className="border-t border-[#D1F4F2] pt-6">
                  <h2 className="text-xl font-black">{t.time}</h2>
                  {slots.length === 0 ? <p className="mt-3 text-sm text-[#45656B]">{t.noSlots}</p> : (
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      {slots.map((slot) => (
                        <button key={slot.id} type="button" onClick={() => setSelectedSlot(slot.id)}
                          className={`border px-4 py-3 text-left text-sm font-semibold ${selectedSlot === slot.id ? "border-[#2A9D8F] bg-[#D1F4F2]" : "border-[#D1F4F2] bg-white hover:border-[#74D3CE]"}`}>
                          {dateLabel(slot.starts_at)} – {new Date(slot.ends_at).toLocaleTimeString(language === "fr" ? "fr-FR" : "en-GB", { hour: "2-digit", minute: "2-digit" })}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {selectedSlot && (
                <div className="border-t border-[#D1F4F2] pt-6">
                  <h2 className="text-xl font-black">{t.callType}</h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <button type="button" onClick={() => setCallType("voice")} className={`border-2 p-4 text-left font-bold ${callType === "voice" ? "border-[#2A9D8F] bg-[#D1F4F2]" : "border-[#D1F4F2] bg-white"}`}>{t.voice}</button>
                    <button type="button" onClick={() => setCallType("video")} className={`border-2 p-4 text-left font-bold ${callType === "video" ? "border-[#2A9D8F] bg-[#D1F4F2]" : "border-[#D1F4F2] bg-white"}`}>{t.video}<span className="mt-1 block text-xs font-normal text-[#45656B]">{t.cameraOff}</span></button>
                  </div>
                  <label className="mt-5 flex items-start gap-3 border border-[#D1F4F2] bg-white p-4 text-sm leading-6">
                    <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-[#2A9D8F]" />
                    <span>{t.consent}</span>
                  </label>
                  <button type="button" onClick={requestBooking} disabled={!consent || busy}
                    className="mt-5 w-full bg-[#264653] px-5 py-3.5 font-bold text-white hover:bg-[#2A9D8F] disabled:opacity-40">{busy ? "…" : t.book}</button>
                </div>
              )}
            </div>
          ) : (
            <div className="border border-[#D1F4F2] bg-white p-6 sm:p-8">
              {booking.status === "pending" && <><h2 className="text-2xl font-black">{t.waiting}</h2><p className="mt-3 text-sm leading-7">{t.pending}</p></>}
              {booking.status === "accepted" && <><h2 className="text-2xl font-black">{t.waiting}</h2><p className="mt-3 text-sm leading-7">{t.accepted}</p></>}
              {booking.status === "declined" && <p className="text-sm leading-7">{t.declined}</p>}
              {booking.status === "cancelled" && <p className="text-sm leading-7">{t.cancelled}</p>}
              {booking.status === "completed" && <p className="text-sm leading-7">{t.completed}</p>}
              <p className="mt-4 text-sm text-[#60777D]">{booking.support_specialists?.display_name} · {dateLabel(booking.scheduled_start)} · {booking.call_type === "voice" ? t.voice : t.video}</p>
              {booking.status === "accepted" && !callActive && <button type="button" onClick={joinCall} disabled={busy} className="mt-6 w-full bg-[#2A9D8F] px-5 py-3.5 font-bold text-white disabled:opacity-40">{busy ? "…" : t.join}</button>}
              {(booking.status === "pending" || booking.status === "accepted") && !callActive && <button type="button" onClick={cancelBooking} disabled={busy} className="mt-6 w-full border border-[#2A9D8F] px-5 py-3 font-bold disabled:opacity-40">{t.cancel}</button>}
              {callError && <p className="mt-3 text-sm text-red-700">{t.callError}</p>}
            </div>
          )}
        {booking?.status === "accepted" && <div className={`mt-6 overflow-hidden border border-[#D1F4F2] bg-white ${callActive ? "" : "hidden"}`}>
          <div ref={callContainer} className="min-h-[560px] w-full" />
        </div>}
      </section>
    </main>
  );
}
