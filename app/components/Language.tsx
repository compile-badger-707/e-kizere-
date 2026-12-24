"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
export type Lang = "rw" | "en" | "fr";
const Context = createContext<{lang: Lang; setLang: (l: Lang) => void}>({lang:"rw",setLang:()=>{}});
export function LanguageProvider({children}:{children:ReactNode}) {
 const [lang,setLang] = useState<Lang>("rw");
 useEffect(()=>{const saved=localStorage.getItem("ekizere-language"); if(saved==="rw"||saved==="en"||saved==="fr") setLang(saved);},[]);
 useEffect(()=>{document.documentElement.lang=lang;},[lang]);
 function change(l:Lang){setLang(l);localStorage.setItem("ekizere-language",l);}
 return <Context.Provider value={{lang,setLang:change}}>{children}</Context.Provider>;
}
export function useLanguage(){return useContext(Context);}
export function LanguageSelect(){
 const {lang,setLang}=useLanguage();
 return <select aria-label="Language / Ururimi / Langue" value={lang} onChange={e=>setLang(e.target.value as Lang)} className="rounded-xl border border-[#74D3CE] bg-white px-2 py-2 text-sm font-bold text-[#264653]">
 <option value="rw">Kinyarwanda</option><option value="en">English</option><option value="fr">Français</option></select>;
}
