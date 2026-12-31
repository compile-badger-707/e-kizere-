import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPrivateDailyRoom } from "@/lib/daily/server";

export const dynamic = "force-dynamic";

export async function POST(_request: Request, context: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(bookingId)) return NextResponse.json({ error: "Invalid booking." }, { status: 400 });

  if (!process.env.DAILY_API_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: "Professional Support calling is not configured yet." }, { status: 503 });
  }

  const userClient = await createClient();
  const { data: auth } = await userClient.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

  const { data: accepted, error: acceptError } = await userClient.rpc("accept_support_booking", { p_booking_id: bookingId });
  if (acceptError || accepted !== true) {
    return NextResponse.json({ error: "This booking cannot be accepted by this account." }, { status: 403 });
  }

  try {
    const admin = createAdminClient();
    const { data: booking, error: bookingError } = await admin
      .from("support_bookings")
      .select("id,scheduled_end,call_type,support_specialists(display_name)")
      .eq("id", bookingId)
      .single();
    if (bookingError || !booking) throw new Error("Accepted booking could not be loaded.");

    const expiresAt = Math.floor(new Date(booking.scheduled_end).getTime() / 1000) + 3600;
    const room = await createPrivateDailyRoom(expiresAt, booking.call_type);
    const { error: insertError } = await admin.from("call_sessions").insert({
      booking_id: bookingId,
      daily_room_name: room.name,
      daily_room_url: room.url,
      expires_at: new Date(expiresAt * 1000).toISOString(),
      status: "ready",
    });
    if (insertError) {
      await fetch(`https://api.daily.co/v1/rooms/${encodeURIComponent(room.name)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${process.env.DAILY_API_KEY}` },
      }).catch(() => undefined);
      throw insertError;
    }
    return NextResponse.json({ accepted: true });
  } catch (error) {
    console.error("Professional Support call room provisioning failed:", error);
    try {
      const admin = createAdminClient();
      await admin.from("support_bookings").update({ status: "pending", updated_at: new Date().toISOString() })
        .eq("id", bookingId).eq("status", "accepted");
    } catch (rollbackError) {
      console.error("Could not restore pending booking after Daily failure:", rollbackError);
    }
    return NextResponse.json({ error: "The private call room could not be prepared. The appointment remains pending; please retry." }, { status: 503 });
  }
}
