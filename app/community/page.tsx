import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";
import CommunityFeed from "./CommunityFeed";

const principles = [
  ["Kubahana", "Buri muntu agira agaciro. Irinde gusebanya, guca imanza, gutoteza cyangwa guhatira undi kuvuga ibyo atiteguye."],
  ["Kurinda ibanga", "Ntugasangize amazina, telefone, aderesi, amafoto cyangwa ibindi biranga umuntu utabanje kubiherwa uburenganzira."],
  ["Kumva mbere yo gutanga inama", "Tega amatwi, koresha amagambo yubaka kandi wibuke ko ubunararibonye bwawe butaba igisubizo kuri buri wese."],
  ["Kumenya igihe hakenewe inzobere", "Iyo ikibazo kirenze ubushobozi bw'ikiganiro gisanzwe, shishikariza umuntu kwegera inzobere cyangwa serivisi z'ubutabazi."]
];

export default function CommunityPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5FFFE] text-[#264653]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#D1F4F2] via-[#F5FFFE] to-white px-5 py-16 md:py-24">
        <div className="relative mx-auto max-w-6xl animate-kizere-in">
          <p className="text-sm font-extrabold uppercase tracking-widest text-[#2A9D8F]">Inkingi ya mbere · E-Kizere</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">E-Kizere Community</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#45656B] md:text-xl">Umuryango ushingiye ku kumva, kubahana no gufashanya. Dushyira imbere ibiganiro byubaka, umutekano n'icyubahiro cya buri muntu.</p>
          <PhotoBanner className="mt-8" src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85" alt="Itsinda ry'inshuti riri kumwe" credit="Unsplash" creditHref="https://unsplash.com/license" />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="text-2xl font-black">Amahame y'umuryango utekanye</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {principles.map(([title, body]) => <article key={title} className="kizere-card rounded-2xl border border-[#D1F4F2] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"><h3 className="text-lg font-extrabold">{title}</h3><p className="mt-3 leading-7 text-gray-600">{body}</p></article>)}
        </div>
        <CommunityFeed />
        <div className="kizere-glass mt-12 rounded-3xl bg-[#264653] p-7 text-white shadow-xl md:p-10">
          <h2 className="text-2xl font-black">Nturi wenyine.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#D1F4F2]">Niba ukeneye kuvuga ku kibazo kigukomereye, ushobora gutangira usoma amakuru ya E-Kizere HER, kuganira na AI Companion cyangwa gushaka ikigo cy'ubufasha kiri hafi yawe.</p>
          <div className="mt-5 flex flex-wrap gap-3"><Link href="/her" className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#264653]">E-Kizere HER</Link><Link href="/companion" className="rounded-xl border border-white/50 px-5 py-3 text-sm font-bold text-white">AI Companion</Link><Link href="/help-map" className="rounded-xl border border-white/50 px-5 py-3 text-sm font-bold text-white">Help Map</Link></div>
        </div>
        <p className="mt-7 text-sm leading-6 text-gray-500">Ku mutekano w'abakoresha, ntugasangize amakuru akuranga mu ruhame. Niba hari umuntu uri mu kaga ako kanya, ntutegereze igisubizo kuri uru rubuga; hamagara inzego zibifitiye ububasha cyangwa umuntu wizeye.</p>
      </section>
    </main>
  );
}
