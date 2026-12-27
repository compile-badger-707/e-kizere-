"use client";

import Link from "next/link";
import { useState } from "react";
import SignOutButton from "@/components/sign-out-button";

const sections = [
  { title: "Abakoresha", description: "Genzura uko konti z'abakoresha zihagaze.", status: "Biteganyijwe", href: "/admin/users" },
  { title: "Abanyamwuga", description: "Reba abasabye kwinjira n'uko igenzura ryabo rihagaze.", status: "Biteganyijwe", href: "/admin/professionals" },
  { title: "Community", description: "Genzura umutekano n'ibikubiye muri Community.", status: "Prototype", href: "/community" },
  { title: "Help Map", description: "Genzura amakuru y'ahantu hatanga ubufasha.", status: "Prototype", href: "/help-map" },
  { title: "Learning Center", description: "Genzura amasomo n'ibikoresho by'ubumenyi.", status: "Prototype", href: "/learning" },
  { title: "Professional Support", description: "Genzura uko igice cy'ubufasha bw'abanyamwuga gihagaze.", status: "Prototype", href: "/professional-support" },
];

export default function AdminDashboardPage() {
  const [notice, setNotice] = useState("Iyi ni Admin Dashboard ya prototype. Imibare n'ibikorwa bizahuzwa na database nyuma y'uko role management irangiye.");
  return (
    <main className="min-h-screen overflow-hidden bg-gradient-to-b from-kizere-mint/40 via-kizere-cream to-white">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere <span className="ml-2 text-sm font-semibold text-kizere-green">ADMIN</span></Link>
          <div className="flex items-center gap-3"><Link href="/dashboard" className="text-sm font-semibold text-kizere-forest underline">Dashboard y'umukoresha</Link><SignOutButton /></div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl animate-kizere-in px-5 py-12 md:py-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div><p className="text-sm font-bold uppercase tracking-widest text-kizere-green">Ubuyobozi bwa E-Kizere</p><h1 className="mt-2 text-3xl font-extrabold text-kizere-forest md:text-4xl">Admin Dashboard</h1><p className="mt-3 max-w-2xl text-gray-600">Aha ni ho uzajya ucungira urubuga, abakoresha, abanyamwuga n'umutekano wa serivisi.</p></div>
          <span className="w-fit rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800">Prototype · Imikorere iracyubakwa</span>
        </div>
        <div className="kizere-card mt-8 rounded-2xl border border-kizere-mint bg-white p-6 shadow-sm md:p-7">
          <h2 className="font-bold text-kizere-forest">Imiterere y'amakuru</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">Nta mibare y'abakoresha, abanyamwuga cyangwa gahunda irerekanwa nk'iy'ukuri kugeza igihe izaba ihujwe na database. Ibi birinda kwerekana imibare y'impimbano.</p>
          <p role="status" className="mt-3 rounded-xl bg-kizere-cream p-3 text-sm text-kizere-forest">{notice}</p>
        </div>
        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((item) => (
            <article key={item.title} className="kizere-card flex flex-col rounded-2xl border border-kizere-mint/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-start justify-between gap-3"><h2 className="text-lg font-extrabold text-kizere-forest">{item.title}</h2><span className="rounded-full bg-kizere-mint px-3 py-1 text-xs font-bold text-kizere-forest">{item.status}</span></div>
              <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">{item.description}</p>
              <Link href={item.href} className="mt-5 inline-flex w-fit rounded-xl border border-kizere-green px-4 py-2 text-sm font-bold text-kizere-forest hover:bg-kizere-mint">Fungura igice →</Link>
            </article>
          ))}
        </section>
        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="kizere-glass rounded-2xl bg-kizere-forest p-6 text-white shadow-lg"><h2 className="text-lg font-bold">Igenzura ry'abanyamwuga</h2><p className="mt-2 text-sm leading-6 text-white/80">Mbere yo kwemerera umujyanama, hazajya hasuzumwa umwirondoro, impamyabumenyi n'uburenganzira bwo gukora. Nta muntu wemewe muri iyi prototype.</p></div>
          <div className="kizere-card rounded-2xl border border-kizere-mint bg-white p-6 shadow-sm"><h2 className="text-lg font-bold text-kizere-forest">Ibanga n'umutekano</h2><p className="mt-2 text-sm leading-6 text-gray-600">Ntukoreshe iyi prototype mu kwakira dosiye z'ubuzima cyangwa ibiganiro by'ibanga. Uburenganzira bwa buri role n'uburyo bwo kurinda amakuru bigomba kubanza kugeragezwa.</p></div>
        </section>
        <div className="mt-8 flex flex-wrap gap-3"><Link href="/" className="rounded-xl bg-kizere-forest px-5 py-3 text-sm font-bold text-white">Reba urubuga</Link><button onClick={() => setNotice("Igenzura ry'ibikorwa riracyubakwa. Nta gikorwa cy'ubuyobozi cyakozwe.")} className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-kizere-forest">Reba uko ibikorwa bihagaze</button></div>
      </div>
    </main>
  );
}
