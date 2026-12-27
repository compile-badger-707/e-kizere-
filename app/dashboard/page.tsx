import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/components/sign-out-button";

const services = [
  {
    number: "01",
    title: "E-Kizere Community",
    subtitle: "Sangira ibitekerezo, wumve abandi, kandi ubone ko utari wenyine.",
    href: "/community",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85", imageAlt: "Young friends supporting each other", 
    symbol: "♡",
    tone: "bg-[#E7F8F5]",
    action: "Jya muri Community",
  },
  {
    number: "02",
    title: "E-Kizere HER",
    subtitle: "Ahantu hihariye hibanda ku mibereho n'ubuzima bw'abakobwa n'abagore bakiri bato.",
    href: "/her",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85", imageAlt: "Women standing together with confidence", 
    symbol: "✿",
    tone: "bg-[#FFF0F4]",
    action: "Fungura HER",
  },
  {
    number: "03",
    title: "AI Companion",
    subtitle: "Ganira n'umufasha wa AI ugufasha gutekereza no gusobanukirwa uko wiyumva.",
    href: "/companion",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85", imageAlt: "Young people talking and listening", 
    symbol: "✧",
    tone: "bg-[#EEF2FF]",
    action: "Tangira kuganira",
  },
  {
    number: "04",
    title: "Help Map",
    subtitle: "Reba ahantu ushobora gushakira ubufasha n'inkunga mu Rwanda.",
    href: "/help-map",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85", imageAlt: "Kigali city view", 
    symbol: "⌖",
    tone: "bg-[#FFF7E8]",
    action: "Reba ikarita",
  },
  {
    number: "05",
    title: "Professional Support",
    subtitle: "Shaka amakuru ajyanye no kubona ubufasha bw'abanyamwuga.",
    href: "/professional-support",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=85", imageAlt: "A group standing together in support", 
    symbol: "＋",
    tone: "bg-[#EAF4FF]",
    action: "Shaka ubufasha",
  },
  {
    number: "06",
    title: "Learning Center",
    subtitle: "Soma kandi wige ku buzima bwo mu mutwe, kwiyitaho no kubaka icyizere.",
    href: "/learning",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85", imageAlt: "Young person in a library", 
    symbol: "▤",
    tone: "bg-[#F1F5E9]",
    action: "Tangira kwiga",
  },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("gender").eq("id", user.id).maybeSingle();
  const showHer = profile?.gender === "female";
  const visibleServices = services.filter((service) => service.href !== "/her" || showHer);

  const rawName = user.user_metadata?.full_name || user.user_metadata?.name;
  const displayName =
    typeof rawName === "string" && rawName.trim()
      ? rawName.trim().split(" ")[0]
      : user.email?.split("@")[0] || "Nshuti";

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5FFFE]">
      <header className="sticky top-0 z-40 border-b border-[#D1F4F2] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2.5" aria-label="E-Kizere dashboard">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#2A9D8F] text-2xl font-bold text-white">♡</span>
            <span className="text-xl font-black tracking-tight text-[#264653]">E-Kizere</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-[#527078] sm:block">Konti yanjye</span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <section className="kizere-glass relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#264653] via-[#245B60] to-[#2A9D8F] px-6 py-10 text-white shadow-2xl shadow-[#264653]/15 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[36px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-[#2A9D8F]/20 blur-2xl" />
          <div className="relative max-w-3xl animate-kizere-in">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A9E8DF]">Aho utangirira</p>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">Muraho, {displayName} 👋</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              E-Kizere ni urubuga rugamije guteza imbere imyumvire myiza ku buzima bwo mu mutwe, guha abantu icyizere no kubafasha kubona inkunga n'ubufasha igihe babikeneye. Ni ahantu umuntu ashobora kwisanzura, kumva ko atari wenyine no kubona inzira imufasha gukomeza ubuzima afite icyizere.
            </p>
            <a href="#serivisi" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#264653] transition hover:bg-[#D1F4F2]">
              Reba serivisi zose <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="serivisi" className="scroll-mt-24 pt-10 sm:pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#2A9D8F]">Serivisi za E-Kizere</p>
              <h2 className="mt-2 text-2xl font-black text-[#264653] sm:text-3xl">Wahitamo ubufasha ukeneye</h2>
              <p className="mt-2 max-w-2xl leading-6 text-[#60777D]">Serivisi zose uzisanga hano. Hitamo aho wifuza gutangirira.</p>
            </div>
            <span className="text-sm font-semibold text-[#527078]">Serivisi {visibleServices.length}</span>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleServices.map((service) => (
              <article key={service.href} className="kizere-card group flex min-h-[245px] flex-col rounded-3xl border border-[#D8ECE9] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#74D3CE] hover:shadow-xl">
                <img src={service.image} alt={service.imageAlt} className="mb-5 h-44 w-full rounded-2xl object-cover shadow-sm transition duration-500 group-hover:scale-[1.01]" loading="lazy" />
                <div className="flex items-start justify-between">
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl font-bold text-[#264653] ${service.tone}`} aria-hidden="true">{service.symbol}</span>
                  <span className="text-xs font-bold tracking-widest text-[#9AB0B2]">{service.number}</span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#264653]">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#60777D]">{service.subtitle}</p>
                <Link href={service.href} className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-[#E7F8F5] px-4 py-2.5 text-sm font-bold text-[#176E67] transition group-hover:bg-[#2A9D8F] group-hover:text-white">
                  {service.action} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="kizere-card rounded-3xl border border-[#D8ECE9] bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#E7F8F5] text-xl text-[#176E67]" aria-hidden="true">♡</span>
              <div>
                <h2 className="font-extrabold text-[#264653]">Wibuke ibi</h2>
                <p className="text-sm text-[#789096]">Ubutumwa bwa E-Kizere</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#60777D]">
              Ntugomba guhangana na buri kibazo wenyine. Gutabaza no kuganira n'umuntu wizeye ni intambwe ikomeye. E-Kizere igufasha kumenya aho watangirira.
            </p>
          </div>
          <div className="rounded-3xl bg-[#D1F4F2] p-6 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-[#176E67]">Ukeneye ubufasha?</p>
            <h2 className="mt-2 text-xl font-black text-[#264653]">Ntutegereze igihe kirekire.</h2>
            <p className="mt-2 text-sm leading-6 text-[#45656B]">Sura Professional Support kugira ngo urebe amakuru ajyanye no gushaka ubufasha bw'umuntu w'umwuga.</p>
            <Link href="/professional-support" className="mt-5 inline-flex items-center gap-2 font-extrabold text-[#176E67] hover:underline">
              Shaka ubufasha <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-[#D8ECE9] pt-6 text-center text-xs leading-6 text-[#789096]">
          E-Kizere · UBUFASHA N'IKIZERE
          <p>Urubuga rugamije kukwereka inzira zo kubona amakuru n'ubufasha. AI Companion ntisimbura inzobere mu buzima bwo mu mutwe.</p>
        </footer>
      </div>
    </main>
  );
}
