"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../components/Language";

type Booking = { id: string; status: string; scheduled_start: string; scheduled_end: string; call_type: "voice" | "video" };
type DailyFrame = { join: (args: Record<string, unknown>) => Promise<void>; leave: () => Promise<void>; destroy: () => void; on: (event: string, callback: () => void) => void };
declare global { interface Window { Daily?: any; DailyIframe?: any; } }
const copy = {
  rw: { title:"Dashboard y'inzobere", intro:"Reba gahunda wasabwe, uyemere cyangwa uyange, wongere amasaha ushobora kwakiriraho abantu.", noAccess:"Iyi dashboard igenewe inzobere E-Kizere yemeje gusa.", noBookings:"Nta gahunda urasabwa.", pending:"Itegereje igisubizo", accepted:"Yemejwe", declined:"Yanzwe", cancelled:"Yahagaritswe", completed:"Yarangiye", accept:"Emera", decline:"Anga", join:"Injira mu kiganiro", availability:"Ongeraho igihe uzabonekaho", start:"Itangira", end:"Irangira", save:"Bika igihe", call:"Uburyo", voice:"Ijwi", video:"Video", error:"Habaye ikibazo. Ongera ugerageze.", back:"Subira kuri Professional Support" },
  en: { title:"Specialist dashboard", intro:"Review appointment requests, accept or decline them, and add times when you are available.", noAccess:"This dashboard is only for specialists verified by E-Kizere.", noBookings:"You have no appointment requests.", pending:"Awaiting response", accepted:"Accepted", declined:"Declined", cancelled:"Cancelled", completed:"Completed", accept:"Accept", decline:"Decline", join:"Join call", availability:"Add your availability", start:"Starts", end:"Ends", save:"Save time", call:"Call type", voice:"Voice", video:"Video", error:"Something went wrong. Please try again.", back:"Back to Professional Support" },
  fr: { title:"Tableau de bord du spécialiste", intro:"Consultez les demandes, acceptez-les ou refusez-les et ajoutez vos disponibilités.", noAccess:"Ce tableau est réservé aux spécialistes vérifiés par E-Kizere.", noBookings:"Aucune demande de rendez-vous.", pending:"En attente", accepted:"Accepté", declined:"Refusé", cancelled:"Annulé", completed:"Terminé", accept:"Accepter", decline:"Refuser", join:"Rejoindre l'appel", availability:"Ajouter vos disponibilités", start:"Début", end:"Fin", save:"Enregistrer", call:"Type d'appel", voice:"Audio", video:"Vidéo", error:"Une erreur s'est produite. Réessayez.", back:"Retour au soutien professionnel" },
} as const;

async function json(response: Response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "request_failed");
  return data;
}

export default function SpecialistDashboard() {
  const { lang } = useLanguage();
  const t = copy[(["rw","en","fr"].includes(lang) ? lang : "rw") as "rw"|"en"|"fr"];
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [access, setAccess] = useState(true);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [error, setError] = useState("");
  const [activeCallId, setActiveCallId] = useState("");
  const callContainer = useRef<HTMLDivElement>(null);
  const callFrame = useRef<DailyFrame | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const data = await json(await fetch("/api/pro-support/specialist/bookings", { cache:"no-store" }));
      setBookings(data.bookings || []);
      setAccess(true);
    } catch (e) {
      const message = e instanceof Error ? e.message : "";
      if (message.includes("Verified specialist")) setAccess(false);
      else setError(t.error);
    } finally { setLoading(false); }
  }, [t.error]);

  useEffect(() => { void load(); }, [load]);

  async function action(id: string, actionName: "accept"|"decline") {
    setBusy(id); setError("");
    try {
      await json(await fetch(`/api/pro-support/bookings/${id}/${actionName}`, { method:"POST" }));
      await load();
    } catch { setError(t.error); }
    finally { setBusy(""); }
  }

  async function addAvailability(event: FormEvent) {
    event.preventDefault(); setBusy("availability"); setError("");
    try {
      await json(await fetch("/api/pro-support/specialist/availability", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ startsAt:new Date(start).toISOString(), endsAt:new Date(end).toISOString() }),
      }));
      setStart(""); setEnd(""); await load();
    } catch { setError(t.error); }
    finally { setBusy(""); }
  }

  useEffect(()=>()=>{if(callFrame.current){void callFrame.current.leave().catch(()=>undefined);callFrame.current.destroy();callFrame.current=null;}},[]);

  async function joinCall(bookingId:string){
    setBusy(bookingId);setError("");
    try{
      const response=await fetch(`/api/pro-support/bookings/${bookingId}/join`,{method:"POST"});
      const data=await json(response);
      if(!window.Daily&&!window.DailyIframe){
        await new Promise<void>((resolve,reject)=>{
          const existing=document.querySelector<HTMLScriptElement>('script[data-daily-sdk="true"]');
          if(existing){existing.addEventListener("load",()=>resolve(),{once:true});existing.addEventListener("error",()=>reject(new Error("Daily SDK failed")),{once:true});}
          else{const script=document.createElement("script");script.src="https://unpkg.com/@daily-co/daily-js";script.crossOrigin="anonymous";script.dataset.dailySdk="true";script.onload=()=>resolve();script.onerror=()=>reject(new Error("Daily SDK failed"));document.head.appendChild(script);}
        });
      }
      const daily=window.DailyIframe||window.Daily;
      if(!daily?.createFrame)throw new Error("Daily SDK unavailable");
      setActiveCallId(bookingId);
      await new Promise<void>(resolve=>window.requestAnimationFrame(()=>resolve()));
      if(!callContainer.current)throw new Error("Call container unavailable");
      const frame=daily.createFrame(callContainer.current,{showLeaveButton:true,showFullscreenButton:false,iframeStyle:{width:"100%",height:"100%",border:"0",minHeight:"560px"}});
      callFrame.current=frame;
      frame.on("left-meeting",()=>{setActiveCallId("");void fetch(`/api/pro-support/bookings/${bookingId}/end`,{method:"POST"});frame.destroy();callFrame.current=null;});
      await frame.join({url:data.roomUrl,token:data.token,startVideoOff:true,startAudioOff:false});
    }catch{setError(t.error);setActiveCallId("");if(callFrame.current){callFrame.current.destroy();callFrame.current=null;}}
    finally{setBusy("");}
  }

  const fmt = (value:string) => new Intl.DateTimeFormat(lang==="fr"?"fr-FR":lang==="rw"?"rw-RW":"en-GB",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value));
  const status = (value:string) => value==="pending"?t.pending:value==="accepted"?t.accepted:value==="declined"?t.declined:value==="cancelled"?t.cancelled:t.completed;

  return <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
    <section className="bg-[#264653] px-5 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <Link href="/professional-support" className="text-sm font-bold text-[#D1F4F2] underline">{t.back}</Link>
        <h1 className="mt-6 text-3xl font-black">{t.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#D1F4F2]">{t.intro}</p>
      </div>
    </section>
    <section className="mx-auto max-w-5xl space-y-8 px-5 py-10">
      {error && <p role="alert" className="border-l-4 border-red-500 bg-red-50 p-4 text-sm text-red-900">{error}</p>}
      {loading ? <p>…</p> : !access ? <p className="border border-[#D1F4F2] bg-white p-6">{t.noAccess}</p> : <>
        <form onSubmit={addAvailability} className="border border-[#D1F4F2] bg-white p-5">
          <h2 className="text-xl font-black">{t.availability}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-bold">{t.start}<input required type="datetime-local" value={start} onChange={e=>setStart(e.target.value)} className="mt-2 block w-full border border-[#D1F4F2] bg-white p-3 font-normal"/></label>
            <label className="text-sm font-bold">{t.end}<input required type="datetime-local" value={end} onChange={e=>setEnd(e.target.value)} className="mt-2 block w-full border border-[#D1F4F2] bg-white p-3 font-normal"/></label>
          </div>
          <button disabled={busy==="availability"} className="mt-4 bg-[#264653] px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{t.save}</button>
        </form>
        <div>
          <h2 className="text-xl font-black">{t.title}</h2>
          {bookings.length===0 ? <p className="mt-3 bg-white p-5 text-sm">{t.noBookings}</p> : <div className="mt-4 grid gap-3">
            {bookings.map(b=><article key={b.id} className="border border-[#D1F4F2] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-bold">{fmt(b.scheduled_start)} – {fmt(b.scheduled_end)}</p>
                <span className="bg-[#D1F4F2] px-3 py-1 text-xs font-bold">{status(b.status)}</span>
              </div>
              <p className="mt-2 text-sm text-[#60777D]">{t.call}: {b.call_type==="voice"?t.voice:t.video}</p>
              {b.status==="accepted" && <button onClick={()=>void joinCall(b.id)} disabled={!!busy} className="mt-4 bg-[#2A9D8F] px-4 py-2 text-sm font-bold text-white disabled:opacity-50">{t.join}</button>}
              {b.status==="pending" && <div className="mt-4 flex gap-3">
                <button onClick={()=>void action(b.id,"accept")} disabled={!!busy} className="bg-[#2A9D8F] px-4 py-2 text-sm font-bold text-white disabled:opacity-50">{t.accept}</button>
                <button onClick={()=>void action(b.id,"decline")} disabled={!!busy} className="border border-[#2A9D8F] px-4 py-2 text-sm font-bold disabled:opacity-50">{t.decline}</button>
              </div>}
            </article>)}
          </div>}
        </div>
        {activeCallId && <div className="border border-[#D1F4F2] bg-white p-3"><h2 className="mb-3 font-black">E-Kizere · Daily</h2><div ref={callContainer} className="min-h-[560px] w-full"/></div>}
      </>}
    </section>
  </main>;
}
