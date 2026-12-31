import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { data: specialist } = await supabase.from("support_specialists").select("id,verification_status,is_active").eq("profile_id", auth.user.id).maybeSingle();
  if (!specialist || specialist.verification_status !== "verified" || !specialist.is_active) {
    return NextResponse.json({ error: "Verified specialist access required." }, { status: 403 });
  }
  const { data, error } = await supabase
    .from("support_bookings")
    .select("id,status,scheduled_start,scheduled_end,call_type,support_specialists(display_name)")
    .eq("specialist_id", specialist.id)
    .order("scheduled_start", { ascending: true })
    .limit(100);
  if (error) return NextResponse.json({ error: "Bookings could not be loaded." }, { status: 503 });
  return NextResponse.json({ bookings: data ?? [], specialistId: specialist.id }, { headers: { "Cache-Control": "no-store" } });
}
