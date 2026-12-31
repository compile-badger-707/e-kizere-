"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLanguage } from "../components/Language";
import { createClient } from "@/lib/supabase/client";

type Post = {
  id: string;
  author_id: string;
  body: string;
  language: string;
  status: "pending" | "approved" | "hidden" | "removed";
  created_at: string;
};

const reportReasons = [
  "Gutoteza cyangwa gusebanya",
  "Ihohoterwa cyangwa iterabwoba",
  "Gushyira ahagaragara amakuru bwite",
  "Amakuru ashobora gushyira umuntu mu kaga",
  "Ibindi binyuranyije n'amahame",
];

export default function CommunityFeed() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const reasonLabels = [["Harassment or bullying","Harcèlement ou intimidation"],["Violence or threats","Violence ou menaces"],["Sharing personal information","Divulgation de données personnelles"],["Information that could put someone at risk","Informations pouvant mettre quelqu’un en danger"],["Other rule violation","Autre infraction"]];
  const [posts, setPosts] = useState<Post[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [body, setBody] = useState("");
  const [language, setLanguage] = useState("rw");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [reporting, setReporting] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState(reportReasons[0]);
  const [reportMessage, setReportMessage] = useState("");

  async function loadFeed() {
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      setUserId(auth.user?.id ?? null);
      const query = supabase.from("community_posts").select("id,author_id,body,language,status,created_at").order("created_at", { ascending: false }).limit(50);
      const { data, error } = await query;
      if (error) throw error;
      setPosts((data ?? []) as Post[]);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Ntibyashobotse gufungura ibiganiro.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadFeed(); }, []);

  async function submitPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!body.trim()) return;
    setSending(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { data: auth, error: authError } = await supabase.auth.getUser();
      if (authError || !auth.user) {
        setMessage(t("Banza winjire muri konti yawe kugira ngo utange igitekerezo.","Sign in to submit a post.","Connectez-vous pour publier."));
        return;
      }
      const { error } = await supabase.from("community_posts").insert({
        author_id: auth.user.id,
        body: body.trim(),
        language,
        status: "pending",
      });
      if (error) throw error;
      setBody("");
      setMessage(t("Igitekerezo cyawe cyakiriwe. Kizabanza gusuzumwa mbere y'uko kigaragara ku bandi.","Your post was received and will be reviewed before publication.","Votre publication a été reçue et sera modérée avant diffusion."));
      await loadFeed();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Ntibyashobotse kohereza igitekerezo.");
    } finally {
      setSending(false);
    }
  }

  async function submitReport(postId: string) {
    setReportMessage("");
    try {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        setReportMessage(t("Banza winjire muri konti yawe.","Please sign in first.","Connectez-vous d’abord."));
        return;
      }
      const { error } = await supabase.from("community_reports").insert({
        post_id: postId,
        reporter_id: auth.user.id,
        reason: reportReason,
      });
      if (error) {
        if (error.code === "23505") throw new Error("Watangaje iki gitekerezo mbere.");
        throw error;
      }
      setReporting(null);
      setReportMessage(t("Murakoze. Itangazo ryanyu ryakiriwe kugira ngo risuzumwe.","Thank you. Your report was received for review.","Merci. Votre signalement a été reçu pour examen."));
    } catch (error) {
      setReportMessage(error instanceof Error ? error.message : "Ntibyashobotse gutanga raporo.");
    }
  }

  const approved = posts.filter((post) => post.status === "approved");
  const ownPending = posts.filter((post) => post.author_id === userId && post.status === "pending");

  return (
    <section className="mt-12" aria-labelledby="community-feed-title">
      <div className="kizere-card rounded-3xl border border-[#D1F4F2] bg-white p-5 shadow-lg shadow-[#264653]/5 sm:p-7">
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">{t("Ibiganiro by'abanyamuryango","Community discussions","Discussions communautaires")}</p>
        <h2 id="community-feed-title" className="mt-2 text-2xl font-black">{t("Sangiza abandi ibitekerezo byawe","Share your thoughts","Partagez vos réflexions")}</h2>
        <p className="mt-2 text-sm leading-6 text-gray-600">{t("Andika icyo wifuza gusangiza abandi. Ntushyiremo amazina yawe bwite, telefone, aderesi cyangwa amakuru y'undi muntu.","Write what you want to share. Do not include names, phone numbers, addresses or anyone's personal information.","Écrivez ce que vous souhaitez partager. N’incluez pas de noms, numéros, adresses ou informations personnelles.")}</p>

        {userId ? (
          <form onSubmit={submitPost} className="mt-5 space-y-3">
            <label className="block text-sm font-bold text-[#264653]">{t("Igitekerezo cyawe","Your post","Votre publication")}
              <textarea value={body} onChange={(event) => setBody(event.target.value)} minLength={1} maxLength={2000} rows={5} required placeholder={t("Andika mu bwisanzure, wubaha abandi...","Write freely and respectfully...","Écrivez librement et avec respect…")} className="mt-2 w-full rounded-2xl border border-[#D1F4F2] bg-[#F5FFFE] p-4 font-normal leading-7 text-[#264653] outline-none transition focus:border-[#2A9D8F] focus:bg-white focus:ring-4 focus:ring-[#74D3CE]/15" />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="text-sm font-semibold text-[#264653]">{t("Ururimi","Language","Langue")}
                <select value={language} onChange={(event) => setLanguage(event.target.value)} className="ml-2 rounded-lg border border-[#D1F4F2] bg-white px-3 py-2">
                  <option value="rw">Ikinyarwanda</option><option value="en">English</option><option value="fr">Français</option>
                </select>
              </label>
              <span className="text-xs text-gray-500">{body.length}/2000</span>
              <button disabled={sending || !body.trim()} className="rounded-xl bg-[#264653] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#264653]/10 transition hover:-translate-y-0.5 hover:bg-[#2A9D8F] disabled:cursor-not-allowed disabled:opacity-50">{sending ? t("Birimo koherezwa...","Sending...","Envoi...") : t("Ohereza igitekerezo","Submit post","Publier")}</button>
            </div>
          </form>
        ) : (
          <div className="mt-5 rounded-2xl bg-[#F5FFFE] p-5">
            <p className="text-sm text-gray-700">{t("Kugira ngo usangize abandi igitekerezo, banza winjire cyangwa ufungure konti.","Sign in or create an account to share a post.","Connectez-vous ou créez un compte pour publier.")}</p>
            <div className="mt-3 flex flex-wrap gap-3"><Link href="/login" className="rounded-xl bg-[#264653] px-4 py-2.5 text-sm font-bold text-white">{t("Injira","Sign in","Connexion")}</Link><Link href="/signup" className="rounded-xl border border-[#2A9D8F] px-4 py-2.5 text-sm font-bold text-[#264653]">{t("Fungura konti","Sign up","Créer un compte")}</Link></div>
          </div>
        )}

        {message && <p role="status" className="mt-4 rounded-xl bg-[#D1F4F2] p-3 text-sm text-[#264653]">{message}</p>}
        {reportMessage && <p role="status" className="mt-3 rounded-xl bg-[#D1F4F2] p-3 text-sm text-[#264653]">{reportMessage}</p>}
      </div>

      {ownPending.length > 0 && (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="font-extrabold text-amber-950">{t("Ibitekerezo byawe bigisuzumwa","Your pending posts","Vos publications en attente")} ({ownPending.length})</h3>
          <p className="mt-1 text-sm text-amber-900">{t("Ibi bigaragara kuri wowe gusa kugeza igihe umuyobozi abisuzumye.","Only you can see these until a moderator reviews them.","Vous seul les voyez en attendant leur modération.")}</p>
          {ownPending.map((post) => <p key={post.id} className="mt-3 rounded-xl bg-white/80 p-3 text-sm text-gray-700">{post.body}</p>)}
        </div>
      )}

      <div className="mt-8 flex items-end justify-between gap-3">
        <div><p className="text-xs font-extrabold uppercase tracking-widest text-[#2A9D8F]">{t("Umuryango","Community","Communauté")}</p><h2 className="mt-1 text-2xl font-black">{t("Ibiganiro byemejwe","Approved discussions","Discussions approuvées")}</h2></div>
        <button type="button" onClick={() => void loadFeed()} className="rounded-lg border border-[#2A9D8F] px-3 py-2 text-xs font-bold text-[#264653]">{t("Ongera urebe","Refresh","Actualiser")}</button>
      </div>

      {loading ? <p className="mt-4 rounded-2xl bg-white p-6 text-sm text-gray-600">{t("Turimo gufungura ibiganiro...","Loading discussions...","Chargement...")}</p> :
        approved.length === 0 ? <p className="mt-4 rounded-2xl border border-[#D1F4F2] bg-white p-6 text-sm text-gray-600">{t("Nta biganiro byemejwe birashyirwaho. Ushobora gutanga igitekerezo cya mbere.","No approved posts yet. You can submit the first one.","Aucune publication approuvée pour le moment.")}</p> :
        <div className="mt-4 grid gap-4">
          {approved.map((post) => (
            <article key={post.id} className="kizere-card rounded-2xl border border-[#D1F4F2] bg-white p-5 shadow-sm transition duration-300 hover:shadow-md">
              <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold text-[#2A9D8F]">{t("Umunyamuryango","Member","Membre")} · {post.language.toUpperCase()}</span><time className="text-xs text-gray-500" dateTime={post.created_at}>{new Date(post.created_at).toLocaleDateString(lang === "rw" ? "rw-RW" : lang === "fr" ? "fr-FR" : "en-GB")}</time></div>
              <p className="mt-3 whitespace-pre-wrap leading-7 text-[#264653]">{post.body}</p>
              <div className="mt-4 border-t border-[#D1F4F2] pt-3">
                {reporting === post.id ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <select value={reportReason} onChange={(event) => setReportReason(event.target.value)} className="min-w-0 flex-1 rounded-lg border border-[#D1F4F2] px-3 py-2 text-sm">{reportReasons.map((reason, i) => <option key={reason} value={reason}>{t(reason, reasonLabels[i][0], reasonLabels[i][1])}</option>)}</select>
                    <button type="button" onClick={() => void submitReport(post.id)} className="rounded-lg bg-[#264653] px-3 py-2 text-xs font-bold text-white">{t("Ohereza raporo","Submit report","Envoyer le signalement")}</button>
                    <button type="button" onClick={() => setReporting(null)} className="rounded-lg border px-3 py-2 text-xs">{t("Reka","Cancel","Annuler")}</button>
                  </div>
                ) : <button type="button" onClick={() => setReporting(post.id)} className="text-xs font-bold text-gray-500 underline">{t("Tanga raporo kuri iki gitekerezo","Report this post","Signaler cette publication")}</button>}
              </div>
            </article>
          ))}
        </div>
      }
      <p className="mt-5 text-xs leading-5 text-gray-500">{t("Ibitekerezo byose bisuzumwa mbere yo kugaragara. Kwirinda gutangaza amakuru bwite ni inshingano ya buri wese. Community si serivisi y'ubutabazi cyangwa ubujyanama bw'inzobere.","Posts are reviewed before publication. Avoid sharing personal information. Community is not an emergency or professional counseling service.","Les publications sont modérées avant leur diffusion. Évitez les données personnelles. La communauté n’est pas un service d’urgence ou de conseil professionnel.")}</p>
    </section>
  );
}
