import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { deleteDailyRoom } from "@/lib/daily/server";

export async function POST(_request: Request, context: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(bookingId)) return NextResponse.json({ error: "Invalid booking." }, { status: 400 });
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { data: booking } = await supabase
    .from("support_bookings")
    .select("id,member_id,specialist_id,support_specialists(profile_id)")
    .eq("id", bookingId)
    .maybeSingle();
  const specialist = Array.isArray(booking?.support_specialists) ? booking?.support_specialists[0] : booking?.support_specialists;
  if (!booking || (booking.member_id !== auth.user.id && specialist?.profile_id !== auth.user.id)) {
    return NextResponse.json({ error: "You are not a participant in this call." }, { status: 403 });
  }
  const admin = createAdminClient();
  const [{ error: sessionError }, { error: bookingError }] = await Promise.all([
    admin.from("call_sessions").update({ status: "ended", ended_at: new Date().toISOString() }).eq("booking_id", bookingId),
    admin.from("support_bookings").update({ status: "completed", updated_at: new Date().toISOString() }).eq("id", bookingId).eq("status", "accepted"),
  ]);
  if (sessionError || bookingError) {
    console.error("Call completion update failed:", sessionError || bookingError);
    return NextResponse.json({ error: "The call status could not be updated." }, { status: 503 });
  }
  try {
    const { data: session } = await admin.from("call_sessions").select("daily_room_name").eq("booking_id", bookingId).maybeSingle();
    if (session?.daily_room_name && process.env.DAILY_API_KEY) await deleteDailyRoom(session.daily_room_name);
  } catch (cleanupError) {
    console.error("Ended call room cleanup failed:", cleanupError);
  }
  return NextResponse.json({ ended: true });
}
