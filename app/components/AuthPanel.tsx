"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useLanguage } from "./Language";
import { createClient } from "@/lib/supabase/client";

type Props = { mode: "login" | "signup" };

export default function AuthPanel({ mode }: Props) {
  const isLogin = mode === "login";
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [gender, setGender] = useState<"" | "female" | "male">("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const copy = {
    rw: {
      login: "Injira", signup: "Iyandikishe", welcome: "URAKAZA NEZA!",
      back: "ONGERA KUGARUKA!", loginTitle: "Injira muri konti yawe",
      signupTitle: "Fungura konti yawe", intro: "Ahantu hatekanye ho gutangirira urugendo rwo kongera kugira icyizere.",
      name: "Amazina", email: "Email", password: "Ijambo ry'ibanga", gender: "Igitsina", female: "Umugore / Umukobwa", male: "Umugabo",
      noAccount: "Nta konti ufite?", haveAccount: "Usanzwe ufite konti?",
      switchSignup: "Iyandikishe", switchLogin: "Injira hano",
      privacy: "Ibanga ryawe ni ingenzi. Menya uko amakuru akoreshwa.",
      loadingLogin: "Turimo kukwinjiza...", loadingSignup: "Turimo gukora konti...",
      success: "Reba muri email yawe wemeze konti yawe.",
      showPassword: "Erekana ijambo ry'ibanga", hidePassword: "Hisha ijambo ry'ibanga"
    },
    en: {
      login: "Log in", signup: "Sign up", welcome: "WELCOME!",
      back: "WELCOME BACK!", loginTitle: "Log in to your account",
      signupTitle: "Create your account", intro: "A safe place to begin your journey toward hope and wellbeing.",
      name: "Full name", email: "Email address", password: "Password", gender: "Gender", female: "Female", male: "Male",
      noAccount: "Don't have an account?", haveAccount: "Already have an account?",
      switchSignup: "Sign up", switchLogin: "Log in here",
      privacy: "Your privacy matters. Learn how your information is used.",
      loadingLogin: "Signing you in...", loadingSignup: "Creating account...",
      success: "Check your email to confirm your account.",
      showPassword: "Show password", hidePassword: "Hide password"
    },
    fr: {
      login: "Connexion", signup: "S'inscrire", welcome: "BIENVENUE !",
      back: "HEUREUX DE VOUS REVOIR !", loginTitle: "Connectez-vous à votre compte",
      signupTitle: "Créez votre compte", intro: "Un espace sûr pour commencer votre chemin vers l'espoir et le bien-être.",
      name: "Nom complet", email: "Adresse e-mail", password: "Mot de passe", gender: "Genre", female: "Femme", male: "Homme",
      noAccount: "Pas encore de compte ?", haveAccount: "Vous avez déjà un compte ?",
      switchSignup: "S'inscrire", switchLogin: "Se connecter",
      privacy: "Votre confidentialité compte. Découvrez comment vos informations sont utilisées.",
      loadingLogin: "Connexion en cours...", loadingSignup: "Création du compte...",
      success: "Consultez votre e-mail pour confirmer votre compte.",
      showPassword: "Afficher le mot de passe", hidePassword: "Masquer le mot de passe"
    }
  }[lang];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const supabase = createClient();
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const requestedPath = new URLSearchParams(window.location.search).get("next");
        const safePath = requestedPath && requestedPath.startsWith("/") && !requestedPath.startsWith("//")
          ? requestedPath
          : "/dashboard";
        window.location.assign(safePath);
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name, full_name: name, gender },
            emailRedirectTo: window.location.origin + "/auth/confirm"
          }
        });
        if (error) throw error;
        setMessage(copy.success);
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Habaye ikibazo. Ongera ugerageze.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={`auth-page ${isLogin ? "auth-login" : "auth-signup"}`}>
      <div className="auth-orb auth-orb-one" />
      <div className="auth-orb auth-orb-two" />
      <Link href="/" className="auth-brand"><span className="auth-brand-mark"><img src="/images/log.png" alt="" className="h-9 w-9 object-contain" /></span> E-Kizere</Link>
      <section className="auth-card" aria-label={isLogin ? copy.login : copy.signup}>
        <div className="auth-welcome">
          <div className="auth-welcome-content">
            <span className="auth-small-label">UBUFASHA N'IKIZERE</span>
            <h2>{isLogin ? copy.back : copy.welcome}</h2>
            <p>{copy.intro}</p>
            <span className="auth-welcome-line" />
          </div>
        </div>
        <div className="auth-form-side">
          <div className="auth-form-inner">
            <div className="auth-mobile-brand"><img src="/images/log.png" alt="" className="h-8 w-8 object-contain" /> E-Kizere</div>
            <span className="auth-eyebrow">{isLogin ? (lang === "rw" ? "AHO UTANGIRIRA" : lang === "fr" ? "VOTRE ESPACE SÛR" : "YOUR SAFE SPACE") : (lang === "rw" ? "TANGIRA URUGENDO" : lang === "fr" ? "COMMENCEZ VOTRE PARCOURS" : "START YOUR JOURNEY")}</span>
            <h1>{isLogin ? copy.loginTitle : copy.signupTitle}</h1>
            <p className="auth-subtitle">{copy.privacy} <Link href="/privacy" className="font-bold underline">{lang === "rw" ? "Soma politiki y'ibanga" : lang === "fr" ? "Lire la politique de confidentialité" : "Read the privacy policy"}</Link></p>
            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <label>{copy.name}
                  <span className="auth-input-wrap"><span aria-hidden="true">♙</span><input required minLength={2} autoComplete="name" value={name} onChange={e => setName(e.target.value)} placeholder={copy.name} /></span>
                </label>
              )}
              {!isLogin && (
                <label>{copy.gender}
                  <span className="auth-input-wrap">
                    <span aria-hidden="true">⚧</span>
                    <select required value={gender} onChange={e => setGender(e.target.value as "" | "female" | "male")} aria-label={copy.gender}>
                      <option value="" disabled>{lang === "rw" ? "Hitamo igitsina" : lang === "fr" ? "Choisir le genre" : "Select gender"}</option>
                      <option value="female">{copy.female}</option>
                      <option value="male">{copy.male}</option>
                    </select>
                  </span>
                </label>
              )}
              <label>{copy.email}
                <span className="auth-input-wrap"><span aria-hidden="true">✉</span><input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" /></span>
              </label>
              <label>{copy.password}
                <span className="auth-input-wrap">
                  <span aria-hidden="true">♙</span>
                  <input required minLength={isLogin ? 1 : 8} type={showPassword ? "text" : "password"} autoComplete={isLogin ? "current-password" : "new-password"} value={password} onChange={e => setPassword(e.target.value)} placeholder={isLogin ? "••••••••" : lang === "rw" ? "Nibura inyuguti 8" : lang === "fr" ? "Au moins 8 caractères" : "At least 8 characters"} />
                  <button type="button" className="auth-password-toggle" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? copy.hidePassword : copy.showPassword} aria-pressed={showPassword}>
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c5.2 0 9 4.8 10 7-.4.9-1.4 2.3-3 3.6M6.2 6.2C3.9 7.7 2.5 10 2 12c1 2.2 4.8 7 10 7 1.3 0 2.5-.3 3.6-.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg>
                    )}
                  </button>
                </span>
              </label>
              {message && <p role={isLogin ? "alert" : "status"} className="auth-message">{message}</p>}
              <button className="auth-submit" disabled={loading}>{loading ? (isLogin ? copy.loadingLogin : copy.loadingSignup) : (isLogin ? copy.login : copy.signup)} <span>→</span></button>
            </form>
            <p className="auth-switch">
              {isLogin ? copy.noAccount : copy.haveAccount}{" "}
              <Link href={isLogin ? "/signup" : "/login"}>{isLogin ? copy.switchSignup : copy.switchLogin}</Link>
            </p>
            <p className="auth-bottom-note">🔒 {copy.privacy}</p>
          </div>
        </div>
      </section>
      <p className="auth-footer">© {new Date().getFullYear()} E-Kizere · UBUFASHA N'IKIZERE</p>
      <style jsx global>{`
        body:has(.auth-page) { background: #264653; }
        body:has(.auth-page) > header, body:has(.auth-page) footer { display: none !important; }
        .auth-page { --aqua:#74D3CE; --mint:#D1F4F2; --pale:#F5FFFE; --deep:#264653; --teal:#2A9D8F; min-height:100vh; padding:76px 24px 48px; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden; isolation:isolate; background:#264653; font-family:Arial,Helvetica,sans-serif; }
        .auth-page * { box-sizing:border-box; }
        .auth-orb { display:none; }
        .auth-orb-one { width:420px;height:420px;top:-220px;left:-120px; }
        .auth-orb-two { width:560px;height:560px;bottom:-370px;right:-170px; }
        .auth-brand { position:absolute;top:26px;left:max(28px,calc((100% - 1080px)/2));color:#F5FFFE;font-size:22px;font-weight:900;letter-spacing:-.7px;display:flex;align-items:center;gap:9px; }
        .auth-brand-mark { width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:#2A9D8F;color:white;font-size:24px; }
        .auth-card { width:min(100%,900px);min-height:510px;display:grid;grid-template-columns:1fr 1fr;position:relative;overflow:hidden;border-radius:12px;background:#F5FFFE;border:1px solid rgba(116,211,206,.8);box-shadow:0 18px 48px rgba(0,0,0,.18);animation:auth-rise .65s ease both; }
        .auth-welcome { position:relative;display:flex;align-items:center;padding:54px 42px;color:#F5FFFE;background:#2A9D8F; }
        .auth-welcome:after { content:"";position:absolute;inset:0;background:#172c3b;clip-path:polygon(100% 0,100% 100%,0 100%); }
        .auth-signup .auth-welcome:after { clip-path:polygon(0 0,100% 0,0 100%); }
        .auth-welcome-content { position:relative;z-index:1;max-width:280px; }
        .auth-small-label,.auth-eyebrow { font-size:10px;font-weight:800;letter-spacing:2.4px;opacity:.82; }
        .auth-welcome h2 { margin:14px 0 12px;font-size:clamp(27px,4vw,39px);line-height:1.12;font-weight:900;letter-spacing:-1.2px; }
        .auth-welcome p { max-width:255px;font-size:13px;line-height:1.7;color:rgba(245,255,254,.9); }
        .auth-welcome-line { display:block;width:48px;height:4px;border-radius:8px;background:#F5FFFE;margin-top:25px; }
        .auth-form-side { display:flex;align-items:center;justify-content:center;padding:48px 46px;background:#172c3b;color:#F5FFFE; }
        .auth-form-inner { width:100%;max-width:330px; }
        .auth-form-inner h1 { margin:12px 0 9px;font-size:27px;line-height:1.15;font-weight:850;letter-spacing:-.8px;color:#F5FFFE; }
        .auth-eyebrow { color:#74D3CE;font-size:9px; }
        .auth-subtitle { margin:0;color:#a9c3c8;font-size:12px;line-height:1.6; }
        .auth-form { display:grid;gap:16px;margin-top:27px; }
        .auth-form label { display:grid;gap:7px;color:#d1e6e5;font-size:11px;font-weight:700;letter-spacing:.2px; }
        .auth-input-wrap { height:43px;display:flex;align-items:center;gap:11px;padding:0 13px;border:1px solid rgba(116,211,206,.38);border-radius:9px;background:rgba(245,255,254,.055);transition:border-color .2s,box-shadow .2s,background .2s; }
        .auth-input-wrap:focus-within { border-color:#74D3CE;background:rgba(116,211,206,.09);box-shadow:0 0 0 3px rgba(116,211,206,.1); }
        .auth-input-wrap>span { color:#74D3CE;font-size:15px; }
        .auth-password-toggle { flex:0 0 28px;width:28px;height:32px;display:grid;place-items:center;padding:4px;border:0;border-radius:6px;background:transparent;color:#74D3CE;cursor:pointer; }
        .auth-password-toggle:hover { background:rgba(116,211,206,.12); }
        .auth-password-toggle:focus-visible { outline:2px solid #74D3CE;outline-offset:2px; }
        .auth-password-toggle svg { width:19px;height:19px; }
        .auth-input-wrap input,.auth-input-wrap select { width:100%;min-width:0;border:0;outline:0;background:transparent;color:#F5FFFE;font-size:12px; }
        .auth-input-wrap select { cursor:pointer; }
        .auth-input-wrap select option { color:#172c3b;background:#F5FFFE; }
        .auth-input-wrap input::placeholder { color:#78949a; }
        .auth-forgot { display:flex;justify-content:flex-end;margin-top:-8px;color:#74D3CE;font-size:10px; }
        .auth-submit { min-height:43px;padding:0 17px;display:flex;align-items:center;justify-content:center;gap:10px;border:0;border-radius:30px;background:linear-gradient(90deg,#2A9D8F,#74D3CE);color:#17333d;font-size:12px;font-weight:900;letter-spacing:.4px;cursor:pointer;box-shadow:0 5px 18px rgba(42,157,143,.25);transition:transform .2s,filter .2s; }
        .auth-submit:hover { transform:translateY(-2px);filter:brightness(1.06); }
        .auth-submit:disabled { opacity:.65;cursor:wait;transform:none; }
        .auth-submit span { font-size:17px; }
        .auth-message { margin:0;padding:10px 12px;border-radius:8px;background:rgba(116,211,206,.13);color:#baf4ed;font-size:11px;line-height:1.5; }
        .auth-switch { margin:20px 0 0;text-align:center;color:#a9c3c8;font-size:11px; }
        .auth-switch a { color:#74D3CE;font-weight:800;text-decoration:underline;text-underline-offset:3px; }
        .auth-bottom-note { margin:20px 0 0;text-align:center;color:#78949a;font-size:9px;line-height:1.5; }
        .auth-mobile-brand { display:none; }
        .auth-footer { position:absolute;bottom:13px;left:0;right:0;text-align:center;color:rgba(209,244,242,.45);font-size:10px;letter-spacing:1px; }
        @keyframes auth-rise { from {opacity:0;transform:translateY(18px) scale(.985)} to {opacity:1;transform:translateY(0) scale(1)} }
        @media(max-width:650px) {
          .auth-page { min-height:100svh;padding:76px 16px 52px;align-items:center; }
          .auth-brand { top:20px;left:20px;font-size:20px; }
          .auth-card { max-width:420px;min-height:0;grid-template-columns:1fr;border-radius:12px; }
          .auth-welcome { min-height:120px;padding:23px 25px; }
          .auth-welcome:after { clip-path:polygon(0 0,100% 0,100% 74%,0 100%); }
          .auth-signup .auth-welcome:after { clip-path:polygon(0 0,100% 0,100% 100%,0 75%); }
          .auth-welcome-content { max-width:100%; }
          .auth-small-label { font-size:8px; }
          .auth-welcome h2 { margin:7px 0 0;font-size:23px; }
          .auth-welcome p,.auth-welcome-line { display:none; }
          .auth-form-side { padding:27px 24px 30px; }
          .auth-form-inner { max-width:100%; }
          .auth-mobile-brand { display:none; }
          .auth-form-inner h1 { font-size:24px; }
          .auth-form { gap:13px;margin-top:21px; }
          .auth-input-wrap { height:45px; }
          .auth-footer { bottom:13px;font-size:8px; }
        }
        @media(prefers-reduced-motion:reduce) { .auth-card { animation:none; } .auth-submit { transition:none; } }
      `}</style>
    </main>
  );
}
