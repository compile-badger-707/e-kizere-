import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };

const recentRequests = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;

function getClientKey(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (recentRequests.get(key) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    recentRequests.set(key, recent);
    return true;
  }
  recent.push(now);
  recentRequests.set(key, recent);
  return false;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Ubusabe buturutse ahantu hatemewe." }, { status: 403 });
  }

  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { error: "Wakoze ubusabe bwinshi mu kanya gato. Tegereza gato wongere ugerageze." },
      { status: 429 },
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI Companion ntishoboye kwakira ubutumwa muri aka kanya. Ongera ugerageze nyuma cyangwa ukoreshe Help Map ushake ubufasha." },
      { status: 503 },
    );
  }

  let body: { messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ubutumwa bwoherejwe ntibwumvikana." }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 8) {
    return NextResponse.json({ error: "Ohereza ubutumwa buri hagati ya 1 na 8." }, { status: 400 });
  }

  const messages: ChatMessage[] = [];
  for (const item of body.messages) {
    if (
      !item ||
      typeof item !== "object" ||
      !("role" in item) ||
      !("content" in item) ||
      !["user", "assistant"].includes(String(item.role)) ||
      typeof item.content !== "string" ||
      item.content.trim().length === 0 ||
      item.content.length > 1200
    ) {
      return NextResponse.json({ error: "Hari ubutumwa butemewe cyangwa burebure cyane." }, { status: 400 });
    }
    messages.push({ role: item.role as ChatMessage["role"], content: item.content.trim() });
  }

  if (messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Ubutumwa bwa nyuma bugomba kuba ubw'ukoresha." }, { status: 400 });
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6-luna",
        instructions: `Uri E-Kizere AI Companion, umufasha utanga amakuru rusange n'inkunga y'ibanze mu Kinyarwanda cyangwa ururimi umuntu agukoresheje. Vugana mu kinyabupfura, impuhwe no kutabogama. Tanga intambwe ntoya zifatika, ubaze ikibazo kimwe gusa igihe bikenewe. Ntuvuge ko uri umuganga, umujyanama w'umwuga cyangwa inzobere. Ntusuzume indwara, ntutange amabwiriza yo kwivuza cyangwa inama z'amategeko nk'aho ari iz'inzobere. Ntusezeranye ibanga cyangwa ko amakuru azabikwa/atazabikwa n'abandi. Saba umuntu kutohereza amazina yuzuye, aderesi, nimero z'irangamuntu, passwords cyangwa andi makuru amuranga. Niba agaragaje ko ashobora kwiyahura, kwikomeretsa cyangwa ko hari umuntu uri mu kaga ako kanya, subiza mu buryo bw'impuhwe, umusabe kwegera umuntu yizeye, kujya ahantu hatekanye no guhamagara inzego z'ubutabazi zo mu gace arimo; ntumutererane ku rutonde rw'ibitekerezo gusa. Ntuhimbe nimero za telefoni, ibigo cyangwa serivisi. Sobanura ko utari serivisi y'ubutabazi kandi ko utasimbura inzobere.`,
        input: messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
        max_output_tokens: 500,
        store: false,
      }),
      signal: AbortSignal.timeout(30_000),
    });

    if (!upstream.ok) {
      const errorBody = await upstream.json().catch(() => null);
      console.error("AI provider request failed:", upstream.status, errorBody?.error?.type || "unknown");
      return NextResponse.json(
        { error: upstream.status === 429
          ? "Serivisi ya AI iri kwakira ubusabe bwinshi cyangwa konti ntifite ubushobozi buhagije. Ongera ugerageze nyuma."
          : "Ntibyashobotse kubona igisubizo cya AI ubu. Ongera ugerageze nyuma." },
        { status: upstream.status === 429 ? 429 : 502 },
      );
    }

    const result = await upstream.json();
    const reply = typeof result.output_text === "string" ? result.output_text.trim() : "";
    if (!reply) {
      return NextResponse.json({ error: "AI ntiyatanze igisubizo. Ongera ugerageze." }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { error: "Habaye ikibazo cyo guhuza na AI. Reba internet wongere ugerageze." },
      { status: 502 },
    );
  }
}
