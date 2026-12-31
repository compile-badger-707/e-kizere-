import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { data: specialist } = await supabase.from("support_specialists").select("id,verification_status,is_active").eq("profile_id", auth.user.id).maybeSingle();
  if (!specialist || specialist.verification_status !== "verified" || !specialist.is_active) {
    return NextResponse.json({ error: "Verified specialist access required." }, { status: 403 });
  }
  let body: { startsAt?: string; endsAt?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid availability." }, { status: 400 }); }
  const start = new Date(body.startsAt || "");
  const end = new Date(body.endsAt || "");
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || start <= new Date() || end <= start || end.getTime() - start.getTime() > 4 * 60 * 60 * 1000) {
    return NextResponse.json({ error: "Choose a future time range up to four hours." }, { status: 400 });
  }
  const { data, error } = await supabase.from("specialist_availability").insert({
    specialist_id: specialist.id, starts_at: start.toISOString(), ends_at: end.toISOString(), status: "available",
  }).select("id,starts_at,ends_at").single();
  if (error) return NextResponse.json({ error: "This availability could not be saved." }, { status: 409 });
  return NextResponse.json({ slot: data }, { status: 201 });
}
