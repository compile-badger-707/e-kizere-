import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createDailyMeetingToken } from "@/lib/daily/server";

export const dynamic = "force-dynamic";

export async function POST(_request: Request, context: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(bookingId)) return NextResponse.json({ error: "Invalid booking." }, { status: 400 });

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });

  const { data: booking, error } = await supabase
    .from("support_bookings")
    .select("id,member_id,specialist_id,status,scheduled_start,scheduled_end,call_type,support_specialists(profile_id,display_name)")
    .eq("id", bookingId)
    .maybeSingle();
  if (error || !booking || booking.status !== "accepted") {
    return NextResponse.json({ error: "The specialist has not accepted this booking yet." }, { status: 403 });
  }

  const specialist = Array.isArray(booking.support_specialists)
    ? booking.support_specialists[0] : booking.support_specialists;
  const scheduledStart = new Date(booking.scheduled_start).getTime();
  const scheduledEnd = new Date(booking.scheduled_end).getTime();
  if (Date.now() < scheduledStart - 15 * 60 * 1000) {
    return NextResponse.json({ error: "The waiting room opens 15 minutes before the appointment." }, { status: 403 });
  }
  if (Date.now() > scheduledEnd + 60 * 60 * 1000) {
    return NextResponse.json({ error: "This appointment has expired." }, { status: 410 });
  }
  const isSpecialist = specialist?.profile_id === auth.user.id;
  const isMember = booking.member_id === auth.user.id;
  if (!isSpecialist && !isMember) return NextResponse.json({ error: "You are not a participant in this call." }, { status: 403 });

  const { data: session, error: sessionError } = await supabase
    .from("call_sessions")
    .select("daily_room_name,daily_room_url,expires_at")
    .eq("booking_id", bookingId)
    .maybeSingle();
  if (sessionError || !session || new Date(session.expires_at).getTime() <= Date.now()) {
    return NextResponse.json({ error: "The private call room is unavailable or expired." }, { status: 410 });
  }

  try {
    const admin = createAdminClient();
    const [{ data: profile }, { data: specialistRecord }] = await Promise.all([
      admin.from("profiles").select("display_name").eq("id", auth.user.id).maybeSingle(),
      admin.from("support_specialists").select("display_name").eq("profile_id", auth.user.id).maybeSingle(),
    ]);
    const userName = (isSpecialist ? specialistRecord?.display_name : profile?.display_name) || "E-Kizere member";
    const expiresAt = Math.min(
      Math.floor(new Date(session.expires_at).getTime() / 1000),
      Math.floor(Date.now() / 1000) + 3600
    );
    const token = await createDailyMeetingToken({
      roomName: session.daily_room_name,
      userName,
      expiresAt,
      callType: booking.call_type,
      isOwner: isSpecialist,
    });
    await admin.from("call_sessions").update({ status: "active" }).eq("booking_id", bookingId);
    return NextResponse.json({
      roomUrl: session.daily_room_url,
      token,
      userName,
      callType: booking.call_type,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Professional Support join token failed:", error);
    return NextResponse.json({ error: "A secure call token could not be created." }, { status: 503 });
  }
}
