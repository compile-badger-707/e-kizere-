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
    image: "/images/services/friendship.jpg", imageAlt: "Young friends supporting each other", 
    action: "Jya muri Community",
  },
  {
    number: "02",
    title: "E-Kizere HER",
    subtitle: "Ahantu hihariye hibanda ku mibereho n'ubuzima bw'abakobwa n'abagore bakiri bato.",
    href: "/her",
    image: "/images/services/her.jpg", imageAlt: "Women standing together with confidence", 
    action: "Fungura HER",
  },
  {
    number: "03",
    title: "AI Companion",
    subtitle: "Ganira n'umufasha wa AI ugufasha gutekereza no gusobanukirwa uko wiyumva.",
    href: "/companion",
    image: "/images/services/ai-companion.jpg", imageAlt: "Young people talking and listening", 
    action: "Tangira kuganira",
  },
  {
    number: "04",
    title: "Help Map",
    subtitle: "Reba ahantu ushobora gushakira ubufasha n'inkunga mu Rwanda.",
    href: "/help-map",
    image: "/images/services/help-map.jpg", imageAlt: "Kigali city view", 
    action: "Reba ikarita",
  },
  {
    number: "05",
    title: "Professional Support",
    subtitle: "Shaka amakuru ajyanye no kubona ubufasha bw'abanyamwuga.",
    href: "/professional-support",
    image: "/images/services/support.jpg", imageAlt: "A group standing together in support", 
    action: "Shaka ubufasha",
  },
  {
    number: "06",
    title: "Learning Center",
    subtitle: "Soma kandi wige ku buzima bwo mu mutwe, kwiyitaho no kubaka icyizere.",
    href: "/learning",
    image: "/images/services/learning.jpg", imageAlt: "Young person in a library", 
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
    <main className="min-h-screen bg-[#F5FFFE]">
      <header className="sticky top-0 z-40 border-b border-[#D1F4F2] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2.5" aria-label="E-Kizere dashboard">
            <span className="grid h-10 w-10 place-items-center overflow-hidden bg-white"><img src="/images/log.png" alt="" className="h-10 w-10 object-contain" /></span>
            <span className="text-xl font-black tracking-tight text-[#264653]">E-Kizere</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-[#527078] sm:block">Konti yanjye</span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <section className="relative overflow-hidden border-l-4 border-[#74D3CE] bg-[#264653] px-6 py-10 text-white sm:px-10 sm:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#A9E8DF]">Aho utangirira</p>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">Muraho, {displayName}</h1>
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
              <article key={service.href} className="group flex min-h-[245px] flex-col border border-[#D1F4F2] bg-white p-5 transition-colors duration-200 hover:border-[#2A9D8F]">
                <img src={service.image} alt={service.imageAlt} className="mb-5 h-44 w-full object-cover" loading="lazy" />
                <div className="flex items-center justify-between border-b border-[#D1F4F2] pb-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2A9D8F]">Serivisi</span>
                  <span className="text-xs font-bold tracking-widest text-[#789096]">{service.number}</span>
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#264653]">{service.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#60777D]">{service.subtitle}</p>
                <Link href={service.href} className="mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-[#2A9D8F] py-2 text-sm font-bold text-[#176E67] transition-colors hover:text-[#264653]">
                  {service.action} <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="border border-[#D1F4F2] bg-white p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="h-1 w-8 bg-[#2A9D8F]" aria-hidden="true" />
              <div>
                <h2 className="font-extrabold text-[#264653]">Wibuke ibi</h2>
                <p className="text-sm text-[#789096]">Ubutumwa bwa E-Kizere</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#60777D]">
              Ntugomba guhangana na buri kibazo wenyine. Gutabaza no kuganira n'umuntu wizeye ni intambwe ikomeye. E-Kizere igufasha kumenya aho watangirira.
            </p>
          </div>
          <div className="border-t-4 border-[#2A9D8F] bg-[#D1F4F2] p-6 sm:p-7">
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
