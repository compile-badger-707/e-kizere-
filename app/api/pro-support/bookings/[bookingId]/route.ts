import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(_request: NextRequest, context: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(bookingId)) return NextResponse.json({ error: "Invalid booking." }, { status: 400 });
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

  const { data, error } = await supabase
    .from("support_bookings")
    .select("id,status,scheduled_start,scheduled_end,call_type,support_specialists(display_name,professional_title)")
    .eq("id", bookingId)
    .maybeSingle();
  if (error || !data) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  const { data: session } = await supabase
    .from("call_sessions")
    .select("status")
    .eq("booking_id", bookingId)
    .maybeSingle();
  const specialist = Array.isArray(data.support_specialists) ? data.support_specialists[0] : data.support_specialists;
  return NextResponse.json({ booking: { ...data, support_specialists: specialist ?? null }, callSession: session ?? null }, { headers: { "Cache-Control": "no-store" } });
}
