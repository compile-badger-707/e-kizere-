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
  const { data, error } = await supabase.rpc("cancel_support_booking", { p_booking_id: bookingId });
  if (error || data !== true) return NextResponse.json({ error: "This booking can no longer be cancelled." }, { status: 409 });
  try {
    const admin = createAdminClient();
    const { data: session } = await admin.from("call_sessions").select("daily_room_name").eq("booking_id", bookingId).maybeSingle();
    if (session?.daily_room_name && process.env.DAILY_API_KEY) await deleteDailyRoom(session.daily_room_name);
  } catch (cleanupError) {
    console.error("Cancelled call room cleanup failed:", cleanupError);
  }
  return NextResponse.json({ cancelled: true });
}
