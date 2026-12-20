import Link from "next/link";
import PhotoBanner from "../components/PhotoBanner";

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-kizere-cream">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-xl font-extrabold text-kizere-forest">♡ E-Kizere</Link>
          <Link href="/" className="text-sm font-bold text-kizere-green">← Ahabanza</Link>
        </div>
      </header>
      <section className="mx-auto max-w-4xl px-5 py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-kizere-green">Inkingi ya mbere</p>
        <PhotoBanner
          className="mt-5"
          src="https://images.pexels.com/photos/35752214/pexels-photo-35752214.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Itsinda ry'inshuti z'Abanyafurika riri kumwe mu munezero"
          credit="Mukhtar Shuaib Mukhtar / Pexels"
          creditHref="https://www.pexels.com/photo/group-of-happy-african-people-outdoors-35752214/"
        />
        <div className="mt-5 rounded-3xl bg-kizere-mint p-8 md:p-12">
          <div className="text-5xl">🤝</div>
          <h1 className="mt-5 text-4xl font-black text-kizere-forest">E-Kizere Community</h1>
          <p className="mt-5 text-lg leading-8 text-gray-700">Umuryango w’abantu bahurira ku kumva, kubahana no gufashanya. Intego ni ugutanga ahantu abantu bashobora gusangiza ibitekerezo n’ubunararibonye mu mutekano, batacirwa urubanza.</p>
          <span className="mt-7 inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-kizere-green">Birimo gutegurwa</span>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-xl font-bold text-kizere-forest">Ibyo tuzashyiramo</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-600">
              <li>Ahantu ho gusangiza ibitekerezo no kungurana inama.</li>
              <li>Amategeko arengera ubuzima bwite n’icyubahiro cya buri wese.</li>
              <li>Uburyo bwo gutanga raporo ku butumwa bubangamira abandi.</li>
              <li>Abagenzuzi bazafasha kurinda umutekano w’abanyamuryango.</li>
            </ul>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-xl font-bold text-kizere-forest">Umutekano ubanza</h2>
            <p className="mt-4 leading-7 text-gray-600">Ntugasangize amakuru akuranga, ijambo ry’ibanga cyangwa amakuru yihariye mu ruhame. Niba uri mu kaga ako kanya, ntutegereze uru rubuga; saba ubufasha bwihuse ku nzego zibishinzwe cyangwa umuntu wizeye.</p>
          </article>
        </div>
        <p className="mt-8 text-sm leading-6 text-gray-500">Community ntiratangira gukora. Turacyubaka uburyo bwo kuyigenzura no kurinda abayikoresha mbere yo kuyifungura.</p>
      </section>
    </main>
  );
}
