"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../components/Language";

type Step = 1 | 2 | 3 | 4 | 5 | 6;
type CallType = "voice" | "video";

const copy = {
  rw: {
    eyebrow: "E-Kizere · Demo yo kwerekana", title: "Vugana n’inzobere",
    intro: "Reba uko gufata gahunda yo kuganira n’inzobere byakorwa kuri E-Kizere.",
    demo: "Iyi ni demo yo kwerekana gusa. Nta nzobere nyayo ihari, nta booking nyayo ikorwa kandi nta guhamagara nyakwo kuba.",
    emergency: "Iyi serivisi si iyo gutabara ibyihutirwa. Niba uri mu kaga ako kanya, hamagara inzego z'ubutabazi.",
    choose: "Hitamo inzobere", sample: "Urugero rwo muri demo", counsellor: "Umujyanama mu mitekerereze",
    psychologist: "Inzobere mu mitekerereze", next: "Komeza", back: "Subira inyuma",
    schedule: "Hitamo itariki n’isaha", date: "Itariki", time: "Isaha", type: "Hitamo uburyo bwo kuganira",
    voice: "Ijwi gusa", video: "Video", cameraOff: "Kamera itangira izimye",
    confirm: "Emeza gahunda", consentTitle: "Kwemera no kurinda ibanga",
    consent: "Nemeye ko iki kiganiro cyaba icyihariye. Numvise ko demo itagaragaza guhamagara nyakwo kandi ko ibiganiro bitazafatwa amajwi.",
    privacy: "Nta recording ikorwa muri iyi demo.", booking: "Incamake ya gahunda",
    specialist: "Inzobere", status: "Imiterere", pending: "Itegereje kwemezwa",
    waitingTitle: "Icyumba cyo gutegereza",
    waitingText: "Muri serivisi nyayo, inzobere ni yo yakwemeza gahunda mbere y’uko winjira mu kiganiro.",
    simulateAccept: "Erekana ko inzobere yemeye (demo)", accepted: "Gahunda yemerewe muri demo",
    enter: "Injira muri demo call", callTitle: "Ikiganiro cya demo",
    noRealCall: "Iyi si call nyayo. Microphone na camera ntibikoreshwa.",
    microphone: "Microphone", camera: "Kamera", on: "Yafunguye", off: "Izimye",
    end: "Soza ikiganiro", ended: "Demo call irarangiye",
    endedText: "Urakoze kugerageza uko Professional Support yakora.",
    restart: "Tangira bundi bushya", cancel: "Hagarika gahunda",
    cancelled: "Gahunda ya demo yahagaritswe.", step: "Intambwe",
  },
  en: {
    eyebrow: "E-Kizere · Presentation demo", title: "Talk to a specialist",
    intro: "See how booking a conversation with a specialist could work on E-Kizere.",
    demo: "This is a presentation demo only. Specialists are examples, no real booking is created and no real call takes place.",
    emergency: "This is not an emergency service. If you are in immediate danger, contact emergency services.",
    choose: "Choose a specialist", sample: "Demo example", counsellor: "Mental health counsellor",
    psychologist: "Psychologist", next: "Continue", back: "Go back",
    schedule: "Choose a date and time", date: "Date", time: "Time", type: "Choose how to talk",
    voice: "Voice only", video: "Video", cameraOff: "Camera starts off",
    confirm: "Confirm booking", consentTitle: "Consent and privacy",
    consent: "I understand this is a private conversation flow. I understand this demo does not make a real call and conversations are not recorded.",
    privacy: "No recording is made in this demo.", booking: "Booking summary",
    specialist: "Specialist", status: "Status", pending: "Awaiting acceptance",
    waitingTitle: "Waiting room",
    waitingText: "In the real service, the specialist would accept the booking before you could join the conversation.",
    simulateAccept: "Show specialist acceptance (demo)", accepted: "Booking accepted in demo",
    enter: "Enter demo call", callTitle: "Demo call",
    noRealCall: "This is not a real call. Your microphone and camera are not accessed.",
    microphone: "Microphone", camera: "Camera", on: "On", off: "Off",
    end: "End conversation", ended: "Demo call ended",
    endedText: "Thank you for trying the Professional Support flow.",
    restart: "Start again", cancel: "Cancel booking",
    cancelled: "Demo booking cancelled.", step: "Step",
  },
  fr: {
    eyebrow: "E-Kizere · Démonstration", title: "Parler à un spécialiste",
    intro: "Découvrez comment prendre rendez-vous avec un spécialiste sur E-Kizere.",
    demo: "Ceci est uniquement une démonstration. Les spécialistes sont des exemples, aucun rendez-vous réel n’est créé et aucun appel réel n’a lieu.",
    emergency: "Ce service n’est pas un service d’urgence. En cas de danger immédiat, contactez les services d’urgence.",
    choose: "Choisir un spécialiste", sample: "Exemple de démonstration", counsellor: "Conseiller en santé mentale",
    psychologist: "Psychologue", next: "Continuer", back: "Retour",
    schedule: "Choisir une date et une heure", date: "Date", time: "Heure", type: "Choisir le mode de communication",
    voice: "Audio uniquement", video: "Vidéo", cameraOff: "La caméra est désactivée au départ",
    confirm: "Confirmer le rendez-vous", consentTitle: "Consentement et confidentialité",
    consent: "Je comprends que cette conversation serait privée. Je comprends que cette démonstration ne lance aucun appel réel et qu’aucun échange n’est enregistré.",
    privacy: "Aucun enregistrement n’est effectué dans cette démonstration.", booking: "Résumé du rendez-vous",
    specialist: "Spécialiste", status: "Statut", pending: "En attente d’acceptation",
    waitingTitle: "Salle d’attente",
    waitingText: "Dans le service réel, le spécialiste accepterait le rendez-vous avant votre entrée dans la conversation.",
    simulateAccept: "Simuler l’acceptation du spécialiste", accepted: "Rendez-vous accepté dans la démonstration",
    enter: "Entrer dans l’appel de démonstration", callTitle: "Appel de démonstration",
    noRealCall: "Ceci n’est pas un appel réel. Votre microphone et votre caméra ne sont pas utilisés.",
    microphone: "Microphone", camera: "Caméra", on: "Activé", off: "Désactivé",
    end: "Terminer la conversation", ended: "Démonstration terminée",
    endedText: "Merci d’avoir découvert le parcours Professional Support.",
    restart: "Recommencer", cancel: "Annuler le rendez-vous",
    cancelled: "Le rendez-vous de démonstration a été annulé.", step: "Étape",
  },
} as const;

export default function ProfessionalSupportDemo() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const [step, setStep] = useState<Step>(1);
  const [specialist, setSpecialist] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [callType, setCallType] = useState<CallType>("voice");
  const [consent, setConsent] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const specialistName = specialist === 0 ? "Aline M." : "Eric N.";
  const specialistRole = specialist === 0 ? t.counsellor : t.psychologist;
  const reset = () => {
    setStep(1); setSpecialist(0); setDate(""); setTime(""); setCallType("voice");
    setConsent(false); setAccepted(false); setMicOn(true); setCameraOn(false); setCancelled(false);
  };

  return (
    <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
      <section className="bg-[#264653] px-4 py-10 text-[#F5FFFE] sm:px-6 md:py-14">
        <div className="mx-auto max-w-4xl">
          <Link href="/professional-support" className="text-sm font-bold text-[#D1F4F2] underline underline-offset-4">← {t.back}</Link>
          <p className="mt-7 text-xs font-extrabold uppercase tracking-[.18em] text-[#74D3CE]">{t.eyebrow}</p>
          <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#D1F4F2] sm:text-lg">{t.intro}</p>
          <div className="mt-6 border-l-4 border-[#74D3CE] bg-[#1D3B47] p-4 text-sm leading-6 text-[#F5FFFE]">{t.demo}</div>
          <div className="mt-3 border-l-4 border-[#D1F4F2] bg-[#1D3B47] p-4 text-sm leading-6 text-[#F5FFFE]">{t.emergency}</div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 md:py-12">
        <div className="mb-7 flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#2A9D8F]">{t.step} {Math.min(step, 5)} / 5</p>
          <div className="h-2 w-36 overflow-hidden rounded-full bg-[#D1F4F2]"><div className="h-full bg-[#2A9D8F] transition-all" style={{ width: `${Math.min(step, 5) * 20}%` }} /></div>
        </div>
        {step === 1 && <div>
          <h2 className="text-2xl font-black sm:text-3xl">{t.choose}</h2><p className="mt-2 text-sm text-[#45656B]">{t.sample}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[0, 1].map((id) => <button key={id} type="button" onClick={() => setSpecialist(id)} className={`min-h-36 border-2 p-5 text-left transition hover:-translate-y-0.5 hover:bg-[#D1F4F2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#264653] ${specialist === id ? "border-[#2A9D8F] bg-[#D1F4F2]" : "border-[#74D3CE] bg-white"}`}>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#74D3CE] text-lg font-black">{id === 0 ? "AM" : "EN"}</span>
              <span className="mt-3 block text-lg font-extrabold">{id === 0 ? "Aline M." : "Eric N."}</span>
              <span className="mt-1 block text-sm text-[#45656B]">{id === 0 ? t.counsellor : t.psychologist}</span>
              <span className="mt-2 block text-xs font-bold uppercase tracking-wide text-[#2A9D8F]">{t.sample}</span>
            </button>)}
          </div>
          <button onClick={() => setStep(2)} className="mt-7 w-full bg-[#264653] px-5 py-3.5 font-bold text-white hover:bg-[#2A9D8F]">{t.next}</button>
        </div>}
        {step === 2 && <div>
          <h2 className="text-2xl font-black sm:text-3xl">{t.schedule}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-bold">{t.date}<input type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} className="mt-2 block w-full border border-[#74D3CE] bg-white px-3 py-3 text-base text-[#264653]" /></label>
            <label className="block text-sm font-bold">{t.time}<select value={time} onChange={(e) => setTime(e.target.value)} className="mt-2 block w-full border border-[#74D3CE] bg-white px-3 py-3 text-base text-[#264653]"><option value="">—</option><option value="09:00">09:00</option><option value="11:30">11:30</option><option value="14:00">14:00</option><option value="16:30">16:30</option></select></label>
          </div>
          <fieldset className="mt-7"><legend className="text-sm font-bold">{t.type}</legend><div className="mt-3 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => { setCallType("voice"); setCameraOn(false); }} className={`border-2 p-4 text-left font-bold ${callType === "voice" ? "border-[#2A9D8F] bg-[#D1F4F2]" : "border-[#74D3CE] bg-white"}`}>{t.voice}</button>
            <button type="button" onClick={() => { setCallType("video"); setCameraOn(false); }} className={`border-2 p-4 text-left font-bold ${callType === "video" ? "border-[#2A9D8F] bg-[#D1F4F2]" : "border-[#74D3CE] bg-white"}`}>{t.video}<span className="mt-1 block text-xs font-normal text-[#45656B]">{t.cameraOff}</span></button>
          </div></fieldset>
          <div className="mt-7 flex gap-3"><button onClick={() => setStep(1)} className="flex-1 border border-[#2A9D8F] px-4 py-3 font-bold">{t.back}</button><button disabled={!date || !time} onClick={() => setStep(3)} className="flex-1 bg-[#264653] px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{t.next}</button></div>
        </div>}
        {step === 3 && <div>
          <h2 className="text-2xl font-black sm:text-3xl">{t.consentTitle}</h2>
          <div className="mt-5 border border-[#74D3CE] bg-white p-5"><h3 className="font-extrabold">{t.booking}</h3><p className="mt-3 text-sm leading-7"><strong>{t.specialist}:</strong> {specialistName} · {specialistRole}<br /><strong>{t.date}:</strong> {date}<br /><strong>{t.time}:</strong> {time}<br /><strong>{t.type}:</strong> {callType === "voice" ? t.voice : t.video}</p></div>
          <label className="mt-5 flex items-start gap-3 border border-[#74D3CE] bg-[#D1F4F2] p-4 text-sm leading-6"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 accent-[#2A9D8F]" /><span>{t.consent}</span></label>
          <p className="mt-3 text-sm text-[#45656B]">{t.privacy}</p>
          <div className="mt-7 flex gap-3"><button onClick={() => setStep(2)} className="flex-1 border border-[#2A9D8F] px-4 py-3 font-bold">{t.back}</button><button disabled={!consent} onClick={() => setStep(4)} className="flex-1 bg-[#264653] px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{t.confirm}</button></div>
        </div>}
        {step === 4 && <div>
          <h2 className="text-2xl font-black sm:text-3xl">{t.waitingTitle}</h2>
          <div className="mt-5 border border-[#74D3CE] bg-white p-5"><p className="font-extrabold">{specialistName} · {specialistRole}</p><p className="mt-2 text-sm text-[#45656B]">{date} · {time} · {callType === "voice" ? t.voice : t.video}</p><p className="mt-4 inline-block bg-[#D1F4F2] px-3 py-2 text-sm font-bold">{t.status}: {accepted ? t.accepted : t.pending}</p><p className="mt-4 text-sm leading-7">{t.waitingText}</p></div>
          {!accepted ? <button onClick={() => setAccepted(true)} className="mt-6 w-full bg-[#2A9D8F] px-5 py-3.5 font-bold text-white">{t.simulateAccept}</button> : <button onClick={() => setStep(5)} className="mt-6 w-full bg-[#264653] px-5 py-3.5 font-bold text-white">{t.enter}</button>}
          <button onClick={() => { setCancelled(true); setStep(6); }} className="mt-3 w-full border border-[#2A9D8F] px-5 py-3 font-bold">{t.cancel}</button>
        </div>}
        {step === 5 && <div>
          <h2 className="mb-4 text-2xl font-black sm:text-3xl">{t.callTitle}</h2>
          <div className="flex min-h-72 flex-col items-center justify-center border border-[#264653] bg-[#264653] p-6 text-center text-white">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#74D3CE] text-2xl font-black text-[#264653]">{specialist === 0 ? "AM" : "EN"}</div>
            <p className="mt-4 text-xl font-extrabold">{specialistName}</p><p className="mt-1 text-sm text-[#D1F4F2]">{specialistRole}</p>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#D1F4F2]">{t.noRealCall}</p>
            {callType === "video" && <div className="mt-4 border border-[#74D3CE] px-4 py-2 text-xs">{t.camera}: {cameraOn ? t.on : t.off}</div>}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3"><button onClick={() => setMicOn((v) => !v)} className="border border-[#74D3CE] bg-white px-3 py-3 text-sm font-bold">{t.microphone}: {micOn ? t.on : t.off}</button>{callType === "video" && <button onClick={() => setCameraOn((v) => !v)} className="border border-[#74D3CE] bg-white px-3 py-3 text-sm font-bold">{t.camera}: {cameraOn ? t.on : t.off}</button>}</div>
          <button onClick={() => setStep(6)} className="mt-5 w-full bg-[#264653] px-5 py-3.5 font-bold text-white">{t.end}</button>
        </div>}
        {step === 6 && <div className="border border-[#74D3CE] bg-white p-6 text-center sm:p-8"><h2 className="text-2xl font-black sm:text-3xl">{cancelled ? t.cancelled : t.ended}</h2><p className="mt-3 text-sm leading-7 text-[#45656B]">{cancelled ? t.cancelled : t.endedText}</p><button onClick={reset} className="mt-6 w-full bg-[#264653] px-5 py-3.5 font-bold text-white">{t.restart}</button></div>}
      </section>
    </main>
  );
}
