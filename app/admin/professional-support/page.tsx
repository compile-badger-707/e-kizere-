"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../components/Language";

type Specialist = { id:string; profile_id:string; display_name:string; professional_title:string; credentials:string; verification_status:string; is_active:boolean };
const copy = {
  rw:{title:"Kwemeza inzobere",intro:"Ongeramo umwirondoro w'inzobere, ugenzure ibyangombwa bye, hanyuma uyemeze mbere y'uko igaragara kuri E-Kizere.",profile:"Supabase Profile ID",name:"Amazina",titleField:"Umwuga / Impamyabumenyi",credentials:"Ibyangombwa n'uruhushya",bio:"Ibisobanuro bigufi",languages:"Indimi (rw, en, fr)",add:"Ongeramo inzobere",verify:"Emeza",reject:"Anga",suspend:"Hagarika",pending:"Birategereje",verified:"Yemejwe",rejected:"Yanzwe",suspended:"Yahagaritswe",noItems:"Nta nzobere zihari.",error:"Habaye ikibazo. Ongera ugerageze.",back:"Subira kuri Professional Support"},
  en:{title:"Specialist verification",intro:"Add a specialist profile, review their credentials, and verify them before they appear on E-Kizere.",profile:"Supabase Profile ID",name:"Full name",titleField:"Professional title",credentials:"Credentials and licence",bio:"Short bio",languages:"Languages (rw, en, fr)",add:"Add specialist",verify:"Verify",reject:"Reject",suspend:"Suspend",pending:"Pending",verified:"Verified",rejected:"Rejected",suspended:"Suspended",noItems:"No specialists yet.",error:"Something went wrong. Please try again.",back:"Back to Professional Support"},
  fr:{title:"Vérification des spécialistes",intro:"Ajoutez un profil, vérifiez ses qualifications et validez-le avant sa publication sur E-Kizere.",profile:"ID du profil Supabase",name:"Nom complet",titleField:"Titre professionnel",credentials:"Diplômes et autorisation",bio:"Courte biographie",languages:"Langues (rw, en, fr)",add:"Ajouter le spécialiste",verify:"Vérifier",reject:"Rejeter",suspend:"Suspendre",pending:"En attente",verified:"Vérifié",rejected:"Rejeté",suspended:"Suspendu",noItems:"Aucun spécialiste.",error:"Une erreur s'est produite. Réessayez.",back:"Retour au soutien professionnel"}
} as const;
async function read(response:Response){const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"request_failed");return data;}

export default function AdminProfessionalSupportPage(){
 const {lang}=useLanguage();
 const t=copy[(["rw","en","fr"].includes(lang)?lang:"rw") as "rw"|"en"|"fr"];
 const [items,setItems]=useState<Specialist[]>([]);
 const [profileId,setProfileId]=useState("");
 const [name,setName]=useState("");
 const [title,setTitle]=useState("");
 const [credentials,setCredentials]=useState("");
 const [bio,setBio]=useState("");
 const [languages,setLanguages]=useState("rw,en");
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
 const load=useCallback(async()=>{try{const data=await read(await fetch("/api/admin/pro-support/specialists",{cache:"no-store"}));setItems(data.specialists||[]);}catch{setError(t.error);}},[t.error]);
 useEffect(()=>{void load();},[load]);
 async function add(event:FormEvent){event.preventDefault();setBusy(true);setError("");try{await read(await fetch("/api/admin/pro-support/specialists",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({profileId,displayName:name,professionalTitle:title,credentials,bio,languages:languages.split(",").map(v=>v.trim())})}));setProfileId("");setName("");setTitle("");setCredentials("");setBio("");await load();}catch(e){setError(e instanceof Error?e.message:t.error);}finally{setBusy(false);}}
 async function action(id:string,actionName:"verify"|"reject"|"suspend"){setBusy(true);setError("");try{await read(await fetch(`/api/admin/pro-support/specialists/${id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:actionName})}));await load();}catch{setError(t.error);}finally{setBusy(false);}}
 const status=(v:string)=>v==="verified"?t.verified:v==="rejected"?t.rejected:v==="suspended"?t.suspended:t.pending;
 return <main className="min-h-screen bg-[#F5FFFE] text-[#264653]">
  <section className="bg-[#264653] px-5 py-10 text-white"><div className="mx-auto max-w-5xl"><Link href="/professional-support" className="text-sm font-bold text-[#D1F4F2] underline">{t.back}</Link><h1 className="mt-6 text-3xl font-black">{t.title}</h1><p className="mt-3 max-w-3xl text-sm leading-7 text-[#D1F4F2]">{t.intro}</p></div></section>
  <section className="mx-auto max-w-5xl space-y-8 px-5 py-10">
   {error&&<p role="alert" className="bg-red-50 p-4 text-sm text-red-900">{error}</p>}
   <form onSubmit={add} className="grid gap-4 border border-[#D1F4F2] bg-white p-6 sm:grid-cols-2">
    <label className="text-sm font-bold sm:col-span-2">{t.profile}<input required value={profileId} onChange={e=>setProfileId(e.target.value)} className="mt-2 block w-full border border-[#D1F4F2] p-3 font-normal"/></label>
    <label className="text-sm font-bold">{t.name}<input required value={name} onChange={e=>setName(e.target.value)} className="mt-2 block w-full border border-[#D1F4F2] p-3 font-normal"/></label>
    <label className="text-sm font-bold">{t.titleField}<input required value={title} onChange={e=>setTitle(e.target.value)} className="mt-2 block w-full border border-[#D1F4F2] p-3 font-normal"/></label>
    <label className="text-sm font-bold sm:col-span-2">{t.credentials}<textarea required value={credentials} onChange={e=>setCredentials(e.target.value)} className="mt-2 block min-h-24 w-full border border-[#D1F4F2] p-3 font-normal"/></label>
    <label className="text-sm font-bold">{t.bio}<textarea value={bio} onChange={e=>setBio(e.target.value)} className="mt-2 block min-h-20 w-full border border-[#D1F4F2] p-3 font-normal"/></label>
    <label className="text-sm font-bold">{t.languages}<input value={languages} onChange={e=>setLanguages(e.target.value)} className="mt-2 block w-full border border-[#D1F4F2] p-3 font-normal"/></label>
    <div className="sm:col-span-2"><button disabled={busy} className="bg-[#264653] px-5 py-3 text-sm font-bold text-white disabled:opacity-50">{t.add}</button></div>
   </form>
   <div><h2 className="text-xl font-black">{t.title}</h2>
    {items.length===0?<p className="mt-3 bg-white p-5 text-sm">{t.noItems}</p>:<div className="mt-4 grid gap-3">{items.map(item=><article key={item.id} className="border border-[#D1F4F2] bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-black">{item.display_name}</h3><p className="mt-1 text-sm text-[#60777D]">{item.professional_title}</p><p className="mt-1 break-all text-xs text-[#60777D]">{item.profile_id}</p></div><span className="bg-[#D1F4F2] px-3 py-1 text-xs font-bold">{status(item.verification_status)}</span></div>
      <p className="mt-3 text-sm leading-6">{item.credentials}</p>
      <div className="mt-4 flex flex-wrap gap-2">
       {item.verification_status!=="verified"&&<button disabled={busy} onClick={()=>void action(item.id,"verify")} className="bg-[#2A9D8F] px-4 py-2 text-sm font-bold text-white">{t.verify}</button>}
       {item.verification_status==="pending"&&<button disabled={busy} onClick={()=>void action(item.id,"reject")} className="border border-[#2A9D8F] px-4 py-2 text-sm font-bold">{t.reject}</button>}
       {item.verification_status==="verified"&&<button disabled={busy} onClick={()=>void action(item.id,"suspend")} className="border border-red-300 px-4 py-2 text-sm font-bold text-red-800">{t.suspend}</button>}
      </div>
    </article>)}</div>}
   </div>
  </section>
 </main>;
}
