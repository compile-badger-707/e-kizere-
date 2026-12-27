"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "../components/Language";
import PhotoBanner from "../components/PhotoBanner";

const lessons = [
  {
    id: "emotions",
    icon: "🌿",
    category: "Kwiyimenya",
    title: "Kumenya amarangamutima",
    duration: "Iminota 5",
    summary: "Kwiga kumenya uko wiyumva, gushyira amazina ku marangamutima no kuyagaragaza mu buryo bwubaka.",
    sections: [
      { heading: "Amarangamutima ni iki?", body: "Amarangamutima ni uko umutima n'ibitekerezo byacu byitabira ibiba mu buzima. Ushobora kumva ibyishimo, agahinda, ubwoba, uburakari cyangwa urujijo. Nta marangamutima agutera kuba umuntu mubi." },
      { heading: "Uko wayamenya", body: "Fata akanya wibaze uti: Ndi kumva iki? Byatangiriye he? Ni iki gishobora kuba kibitera? Reba n'ibimenyetso byo ku mubiri, nko guhumeka vuba cyangwa kugira imbaraga nke." },
      { heading: "Icyo wagerageza", body: "Andika ijambo rimwe risobanura uko wiyumva. Niba ubishaka, ganira n'umuntu wizeye. Ntugahatire kuvuga ibintu utiteguye kuvuga." }
    ],
    activity: "Ubu uramutse uhisemo ijambo rimwe risobanura uko wiyumva, ryaba irihe?"
  },
  {
    id: "self-care",
    icon: "🧘",
    category: "Kwiyitaho",
    title: "Kwiyitaho buri munsi",
    duration: "Iminota 4",
    summary: "Uburyo bworoheje bwo kwita ku mubiri no ku bitekerezo mu buzima bwa buri munsi.",
    sections: [
      { heading: "Kwiyitaho bisobanuye iki?", body: "Ni ibikorwa bito bifasha umubiri n'ibitekerezo kubona ibyo bikenera. Si ukwikunda birenze abandi; ni ukwemera ko nawe ukeneye kwitabwaho." },
      { heading: "Intambwe ntoya", body: "Gerageza kuruhuka no gusinzira bihagije uko bishoboka, kunywa amazi, kurya neza, kugenda cyangwa gukora imyitozo yoroheje, no gufata akanya ko gukora ikintu kigushimisha." },
      { heading: "Iyo bitakoroheye", body: "Ntukishyireho igitutu cyo gukora byose icyarimwe. Hitamo ikintu kimwe gito ushobora gukora uyu munsi. Niba kumva ubabaye cyangwa udafite imbaraga bikomeje kukubuza gukora ibyo usanzwe ukora, ganira n'umuntu wizeye cyangwa ushake ubufasha bw'inzobere." }
    ],
    activity: "Ni ikihe gikorwa kimwe cyoroheje wakora uyu munsi kugira ngo wiyiteho?"
  },
  {
    id: "relationships",
    icon: "🤝",
    category: "Imibanire",
    title: "Kubaka umubano mwiza",
    duration: "Iminota 5",
    summary: "Ubumenyi bufasha kubana n'abandi mu bwubahane, kumvikana no gushyiraho imbibi zinoze.",
    sections: [
      { heading: "Kuganira mu bwubahane", body: "Umubano mwiza ushingira ku kumva no kubaha undi, kuvuga ibitekerezo utamutesha agaciro, no kwemera ko abantu bashobora kutabona ibintu kimwe." },
      { heading: "Gushyiraho imbibi", body: "Ufite uburenganzira bwo kuvuga uti oya, gusaba umwanya, no kuvuga ikintu utishimiye. Imbibi nziza zigaragaza ibyo wemera n'ibyo ut emera, kandi zigomba kubahiriza umutekano n'uburenganzira bwa buri wese." .replace("ut emera", "utemera") },
      { heading: "Iyo umubano utari mwiza", body: "Niba umuntu agutera ubwoba, agukangisha cyangwa akugirira nabi, si ngombwa kubyihanganira wenyine. Shaka umuntu wizeye cyangwa serivisi ibifasha. Umutekano wawe uza mbere." }
    ],
    activity: "Tekereza ku buryo bumwe ushobora kuvugamo igitekerezo cyawe mu bwubahane."
  },
  {
    id: "safety",
    icon: "🛡️",
    category: "Umutekano",
    title: "Umutekano no gushaka ubufasha",
    duration: "Iminota 6",
    summary: "Kumenya igihe ikibazo gisaba ubufasha bw'umuntu wizewe cyangwa inzobere.",
    sections: [
      { heading: "Menya abantu wizeye", body: "Tekereza ku muntu mukuru wizeye ushobora kuganiriza: umubyeyi, umurezi, umwarimu, umujyanama cyangwa undi muntu wizewe. Ushobora no kwandika uburyo wamugeraho." },
      { heading: "Saba ubufasha", body: "Ntugomba gutegereza ko ikibazo gikomera. Sangiza uwo wizeye gusa ibyo wumva ushobora kuvuga. Niba umuntu wa mbere atagufashije, gerageza kugana undi muntu cyangwa serivisi ibifasha." },
      { heading: "Mu gihe cy'akaga", body: "Niba wowe cyangwa undi muntu muri mu kaga ako kanya, jya ahantu hatekanye niba bishoboka, wegere umuntu wizewe uri hafi cyangwa inzego z'ubutabazi zo mu gace urimo. Ntutegereze igisubizo cya E-Kizere." }
    ],
    activity: "Ni nde muntu wizeye ushobora kugana igihe ukeneye ubufasha?"
  },
  {
    id: "digital",
    icon: "🔐",
    category: "Umutekano",
    title: "Umutekano wawe kuri internet",
    duration: "Iminota 4",
    summary: "Uko warinda amakuru yawe bwite no gukoresha imbuga nkoranyambaga witonze.",
    sections: [
      { heading: "Rinda amakuru bwite", body: "Irinde gushyira ku mugaragaro aderesi y'urugo, aho wiga, nimero zawe, ijambo ry'ibanga cyangwa amakuru ashobora kukugaragaza. Koresha ijambo ry'ibanga rikomeye kandi nturisangize abandi." },
      { heading: "Tekereza mbere yo gusangiza", body: "Amakuru cyangwa amafoto umaze kohereza bishobora gukwirakwira. Banza utekereze ku ngaruka zishobora kubaho kandi wibuke ko ushobora kwanga gusangiza ikintu." },
      { heading: "Iyo uhuye n'ikibazo", body: "Bika ibimenyetso niba kubikora bitagushyira mu kaga, koresha uburyo bwo gutanga raporo no guhagarika uwakubangamiye, kandi ubwire umuntu wizeye. Niba igikoresho cyawe gikurikiranwa, koresha igikoresho gitekanye igihe bishoboka." }
    ],
    activity: "Ni iyihe ntambwe imwe wakora uyu munsi kugira ngo urinde amakuru yawe kuri internet?"
  },
  {
    id: "stress",
    icon: "🌤️",
    category: "Kwiyitaho",
    title: "Guhangana n'ibihe by'umunaniro n'igitutu",
    duration: "Iminota 5",
    summary: "Kumenya ibimenyetso by'igitutu no kugerageza uburyo bworoheje bwo kwisubiraho.",
    sections: [
      { heading: "Menya ibimenyetso", body: "Igitutu gishobora kugaragara mu buryo butandukanye: guhangayika, kurakara, kubura ibitotsi, kunanirwa kwibanda cyangwa kumva unaniwe. Buri muntu ashobora kucyitwaramo mu buryo bwe." },
      { heading: "Fata akaruhuko gato", body: "Niba uri ahantu hatekanye, gerageza guhumeka gahoro, kurambura umubiri, kugenda gato cyangwa kugabanya ibintu byinshi uri kugerageza gukora icyarimwe. Hitamo uburyo bukunogeye." },
      { heading: "Shaka ubufasha igihe bikenewe", body: "Niba igitutu gikomeje cyangwa kikabangamira ubuzima bwawe bwa buri munsi, ganira n'umuntu wizeye cyangwa inzobere. Izi nama rusange ntizisimbura ubuvuzi cyangwa ubujyanama bw'umwuga." }
    ],
    activity: "Ni iki kigufasha gutuza mu buryo butekanye kandi butakugiraho ingaruka?"
  }
];

const categories = ["Byose", "Kwiyimenya", "Kwiyitaho", "Imibanire", "Umutekano"];

const labels: Record<string, string[]> = {"Byose":["All","Tout"],"Kwiyimenya":["Self-awareness","Connaissance de soi"],"Kwiyitaho":["Self-care","Bien-être"],"Imibanire":["Relationships","Relations"],"Umutekano":["Safety","Sécurité"]};
const titles = [["Understanding emotions","Comprendre ses émotions"],["Daily self-care","Prendre soin de soi au quotidien"],["Building healthy relationships","Construire des relations saines"],["Safety and seeking support","Sécurité et recherche de soutien"],["Online safety","Sécurité en ligne"],["Coping with stress","Faire face au stress"]];
const summaries = [["Learn to recognize, name and express emotions constructively.","Apprenez à reconnaître, nommer et exprimer vos émotions de manière constructive."],["Simple ways to care for your body and mind every day.","Des gestes simples pour prendre soin du corps et de l’esprit."],["Practice respect, understanding and healthy boundaries.","Cultivez le respect, la compréhension et des limites saines."],["Recognize when to seek help from a trusted person or professional.","Sachez quand demander de l’aide à une personne de confiance ou à un professionnel."],["Protect your personal information and use social media thoughtfully.","Protégez vos données personnelles et utilisez les réseaux sociaux avec prudence."],["Recognize stress and try simple ways to recover.","Reconnaissez le stress et essayez des moyens simples de récupérer."]];
const activities = [["What one word describes how you feel now?","Quel mot décrit votre état actuel ?"],["What small act of self-care could you try today?","Quel petit geste de bien-être pourriez-vous faire aujourd’hui ?"],["How could you express an opinion respectfully?","Comment exprimer une opinion avec respect ?"],["Who could you turn to for help?","Vers qui pourriez-vous vous tourner ?"],["What step could protect your privacy online?","Quelle mesure protégerait votre vie privée en ligne ?"],["What helps you feel calm safely?","Qu’est-ce qui vous aide à vous apaiser en sécurité ?"]];
const sections = [[["What are emotions?","Que sont les émotions ?"],["Emotions are responses to life events. Joy, sadness, fear, anger and confusion are all valid feelings.","Les émotions sont des réactions aux événements. Joie, tristesse, peur, colère et confusion sont des ressentis légitimes."],["Recognizing feelings","Reconnaître ses émotions"],["Ask what you feel, what triggered it and what your body signals.","Demandez-vous ce que vous ressentez, ce qui l’a déclenché et ce que signale votre corps."],["Try this","À essayer"],["Name one feeling and, if you wish, talk to someone you trust. You need not share before you are ready.","Nommez une émotion et, si vous le souhaitez, parlez à une personne de confiance. Rien ne vous oblige à vous confier."]],[["What is self-care?","Qu’est-ce que le bien-être ?"],["Small actions that meet your physical and emotional needs. You deserve care.","De petits gestes qui répondent à vos besoins physiques et émotionnels. Vous méritez de l’attention."],["Small steps","Petits pas"],["Rest, drink water, eat regularly, move gently and make time for something enjoyable.","Reposez-vous, buvez de l’eau, mangez régulièrement, bougez doucement et faites une activité agréable."],["When it is difficult","Quand c’est difficile"],["Choose one manageable action. If low mood or fatigue persists and disrupts daily life, seek trusted or professional support.","Choisissez un geste réalisable. Si la tristesse ou la fatigue persiste et perturbe votre quotidien, demandez du soutien."]],[["Respectful conversation","Dialoguer avec respect"],["Listen, respect differences and express your views without belittling others.","Écoutez, respectez les différences et exprimez vos idées sans rabaisser les autres."],["Setting boundaries","Poser des limites"],["You may say no, ask for space and express discomfort. Respect everyone’s safety and rights.","Vous pouvez dire non, demander de l’espace et exprimer votre malaise. Respectez la sécurité et les droits de chacun."],["When a relationship is unsafe","Quand une relation est dangereuse"],["If someone threatens or harms you, reach out to a trusted person or support service.","Si quelqu’un vous menace ou vous fait du mal, contactez une personne de confiance ou un service d’aide."]],[["Identify trusted people","Identifier des personnes de confiance"],["Consider a trusted adult, parent, teacher, counselor or other safe person and how to reach them.","Pensez à un adulte de confiance, parent, enseignant ou conseiller et à la manière de le joindre."],["Ask for help","Demander de l’aide"],["You need not wait for a crisis. Share only what you feel ready to share. If one person cannot help, try another.","N’attendez pas une crise. Partagez seulement ce que vous êtes prêt à dire. Si une personne ne peut pas aider, essayez une autre."],["In immediate danger","En cas de danger immédiat"],["Move somewhere safe if possible and contact a trusted person or local emergency services. Do not wait for E-Kizere.","Mettez-vous en sécurité si possible et contactez une personne de confiance ou les secours locaux. N’attendez pas E-Kizere."]],[["Protect personal information","Protéger ses données"],["Avoid posting your address, school, phone number or passwords. Use strong passwords and keep them private.","Ne publiez pas votre adresse, école, numéro ou mots de passe. Utilisez des mots de passe solides et gardez-les privés."],["Think before sharing","Réfléchir avant de partager"],["Photos and messages may spread. Consider the consequences and remember you can decline to share.","Photos et messages peuvent circuler. Pensez aux conséquences et sachez que vous pouvez refuser de partager."],["If something goes wrong","En cas de problème"],["If safe, save evidence, report or block the person and tell someone you trust. Use a safe device if yours is monitored.","Si cela ne vous expose pas, conservez des preuves, signalez ou bloquez la personne et parlez à quelqu’un de confiance. Utilisez un appareil sûr si le vôtre est surveillé."]],[["Recognize signs","Reconnaître les signes"],["Stress can appear as worry, irritability, poor sleep, difficulty concentrating or fatigue.","Le stress peut se manifester par de l’inquiétude, de l’irritabilité, un mauvais sommeil, des difficultés de concentration ou de la fatigue."],["Take a short break","Faire une pause"],["If safe, breathe slowly, stretch, walk or reduce the number of tasks you are doing at once.","Si vous êtes en sécurité, respirez lentement, étirez-vous, marchez ou réduisez le nombre de tâches simultanées."],["Seek support when needed","Demander du soutien"],["If stress persists or disrupts daily life, talk to someone you trust or a professional. This is not a substitute for care.","Si le stress persiste ou perturbe votre quotidien, parlez à une personne de confiance ou à un professionnel. Ces conseils ne remplacent pas les soins."]]];

export default function LearningPage() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const tr = (pair: string[], original: string) => lang === "rw" ? original : pair[lang === "en" ? 0 : 1];
  const displayLessons = useMemo(() => lessons.map((l, i) => ({ ...l, title: tr(titles[i], l.title), summary: tr(summaries[i], l.summary), activity: tr(activities[i], l.activity), sections: l.sections.map((sec, j) => ({heading: tr(sections[i][j*2], sec.heading), body: tr(sections[i][j*2+1], sec.body)})) })), [lang]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Byose");
  const [openLesson, setOpenLesson] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);

  const filteredLessons = useMemo(() => displayLessons.filter((lesson) => {
    const matchesCategory = category === "Byose" || lesson.category === category;
    const text = (lesson.title + " " + lesson.summary + " " + lesson.category).toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  }), [category, query, displayLessons]);

  function toggleComplete(id: string) {
    setCompleted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-kizere-cream">


      <section className="relative overflow-hidden bg-gradient-to-br from-kizere-cream via-kizere-mint to-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-5xl animate-kizere-in text-center">
          <PhotoBanner
            className="mb-8"
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=85"
            alt="Abanyeshuri bo muri Afurika bakurikiye isomo mu ishuri"
            credit="Unsplash"
            creditHref="https://unsplash.com/license"
          />
          <p className="font-bold uppercase tracking-widest text-kizere-green">E-Kizere Learning Center</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-kizere-forest md:text-5xl">{t("Ubumenyi ni intambwe igana ku mpinduka.","Knowledge is a step towards change.","Le savoir est un pas vers le changement.")}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">{t("Amasomo magufi agufasha kwiyimenya, kwiyitaho, kubaka umubano mwiza no kumenya aho washakira ubufasha.","Short lessons on self-awareness, self-care, relationships and finding support.","Des leçons courtes sur la connaissance de soi, le bien-être, les relations et la recherche de soutien.")}</p>
          <div className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-kizere-forest shadow-sm">
            {t("Amasomo warangije","Lessons completed","Leçons terminées")}: {completed.length} / {lessons.length}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-kizere-forest">{t("Hitamo icyo wifuza kwigaho","Choose a topic","Choisissez un sujet")}</h2>
          <p className="mt-3 text-gray-600">{t("Hitamo isomo, urisome ku muvuduko wawe, hanyuma urishyire mu yo warangije.","Choose a lesson, read at your own pace and mark it complete.","Choisissez une leçon, lisez à votre rythme et marquez-la comme terminée.")}</p>
        </div>

        <label htmlFor="lesson-search" className="mb-2 block text-sm font-bold text-kizere-forest">{t("Shakisha isomo","Search lessons","Rechercher une leçon")}</label>
        <input id="lesson-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("Andika ijambo cyangwa umutwe w’isomo...","Enter a keyword or lesson title...","Saisissez un mot ou un titre…")} className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-kizere-green focus:ring-2 focus:ring-kizere-green/20" />

        <div className="mt-5 flex flex-wrap gap-2" aria-label="Shungura amasomo">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-kizere-forest text-white" : "border border-gray-300 bg-white text-gray-700 hover:border-kizere-green"}`} aria-pressed={category === item}>{item === "Byose" ? t(item,"All","Tout") : tr(labels[item], item)}</button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredLessons.map((lesson) => {
            const isOpen = openLesson === lesson.id;
            const isCompleted = completed.includes(lesson.id);
            return (
              <article key={lesson.id} className="kizere-card overflow-hidden rounded-2xl border border-kizere-mint/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-4xl" aria-hidden="true">{lesson.icon}</span>
                    {isCompleted && <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">{t("✓ Warangije","✓ Completed","✓ Terminé")}</span>}
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wide text-kizere-green">{tr(labels[lesson.category], lesson.category)} · {lang === "rw" ? lesson.duration : lang === "en" ? lesson.duration.replace("Iminota","Minutes") : lesson.duration.replace("Iminota","Minutes")}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-kizere-forest">{lesson.title}</h3>
                  <p className="mt-3 leading-7 text-gray-600">{lesson.summary}</p>
                  <button onClick={() => setOpenLesson(isOpen ? null : lesson.id)} aria-expanded={isOpen} className="mt-5 w-full rounded-xl bg-kizere-forest px-5 py-3 font-bold text-white hover:bg-kizere-green">
                    {isOpen ? t("Funga isomo","Close lesson","Fermer la leçon") : t("Soma isomo","Read lesson","Lire la leçon")}
                  </button>
                </div>
                {isOpen && (
                  <div className="border-t border-gray-100 bg-kizere-cream/60 p-6">
                    <div className="space-y-5">
                      {lesson.sections.map((section) => (
                        <div key={section.heading}>
                          <h4 className="font-extrabold text-kizere-forest">{section.heading}</h4>
                          <p className="mt-2 leading-7 text-gray-700">{section.body}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 rounded-xl border border-kizere-mint bg-white p-4">
                      <h4 className="font-extrabold text-kizere-forest">{t("Tekereza kuri ibi","Reflect on this","Réfléchissez à ceci")}</h4>
                      <p className="mt-2 text-sm leading-6 text-gray-700">{lesson.activity}</p>
                      <p className="mt-2 text-xs text-gray-500">{t("Ntugomba kwandika cyangwa gusangiza igisubizo cyawe. Ushobora kugitekerezaho wenyine.","You do not need to write or share your answer. You can reflect privately.","Vous n’avez pas à écrire ni à partager votre réponse. Vous pouvez y réfléchir en privé.")}</p>
                    </div>
                    <button onClick={() => toggleComplete(lesson.id)} className={`mt-5 w-full rounded-xl px-5 py-3 font-bold ${isCompleted ? "border border-kizere-forest bg-white text-kizere-forest" : "bg-kizere-green text-white hover:bg-kizere-forest"}`}>
                      {isCompleted ? t("Kuramo mu masomo narangije","Mark incomplete","Marquer comme non terminé") : t("Narangije iri somo","Mark complete","Marquer comme terminé")}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {filteredLessons.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
            <p className="font-bold text-kizere-forest">{t("Nta somo ribonetse.","No lessons found.","Aucune leçon trouvée.")}</p>
            <p className="mt-2 text-sm text-gray-600">{t("Gerageza irindi jambo cyangwa uhitemo “Byose”.","Try another term or select All.","Essayez un autre mot ou sélectionnez Tout.")}</p>
            <button onClick={() => { setQuery(""); setCategory("Byose"); }} className="mt-4 rounded-xl bg-kizere-forest px-5 py-2 font-bold text-white">{t("Siba ibyo washakishije","Clear search","Effacer la recherche")}</button>
          </div>
        )}
      </section>

      <section className="bg-kizere-mint px-5 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-extrabold text-kizere-forest">{t("Ukeneye ubufasha burenze aya masomo?","Need more support?","Besoin de plus de soutien ?")}</h2>
          <p className="mt-4 leading-7 text-gray-700">{t("Izi nyigisho zitanga amakuru rusange gusa. Ntizisuzuma indwara, ntizivura kandi ntizisimbura ubufasha bw'inzobere. Ushobora kureba amakuru y'ubufasha kuri E-Kizere HER, Help Map cyangwa Professional Support. Ku makuru y'ibigo, aho biherereye n'uburyo bwo kubigeraho, reba amakuru yemewe kuri buri gice.","These lessons provide general information, not diagnosis or treatment, and do not replace professional support. Explore HER, Help Map or Professional Support for further resources.","Ces leçons donnent des informations générales, sans diagnostic ni traitement, et ne remplacent pas un professionnel. Consultez HER, la carte ou le soutien professionnel.")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/her" className="rounded-xl bg-kizere-forest px-5 py-3 font-bold text-white">E-Kizere HER</a>
            <a href="/help-map" className="rounded-xl border border-kizere-forest bg-white px-5 py-3 font-bold text-kizere-forest">Help Map</a>
            <a href="/professional-support" className="rounded-xl border border-kizere-forest bg-white px-5 py-3 font-bold text-kizere-forest">Professional Support</a>
          </div>
          <p className="mt-6 text-sm leading-6 text-gray-700">{t("Niba wowe cyangwa undi muntu ari mu kaga ako kanya, shaka ahantu hatekanye, wegere umuntu wizeye cyangwa inzego z'ubutabazi zo mu gace urimo. Ntutegereze igisubizo cya E-Kizere.","If anyone is in immediate danger, move somewhere safe and contact a trusted person or local emergency services. Do not wait for E-Kizere.","En cas de danger immédiat, mettez-vous en sécurité et contactez une personne de confiance ou les secours locaux. N’attendez pas E-Kizere.")}</p>
        </div>
      </section>

      <footer className="bg-kizere-forest px-5 py-8 text-center text-sm text-white">© {new Date().getFullYear()} E-Kizere. {t("Icyizere gitangirira hano.","Hope starts here.","L’espoir commence ici.")}</footer>
    </main>
  );
}
