import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError || !auth.user) {
    return NextResponse.json({ error: "Sign in before booking a specialist." }, { status: 401 });
  }

  let body: { availabilityId?: string; callType?: string; consent?: boolean };
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: "Invalid booking request." }, { status: 400 });
  }
  if (!body.availabilityId || !/^[0-9a-f-]{36}$/i.test(body.availabilityId) ||
      !["voice", "video"].includes(body.callType || "") || body.consent !== true) {
    return NextResponse.json({ error: "Choose a valid time, call type and consent." }, { status: 400 });
  }

  const { data: bookingId, error } = await supabase.rpc("create_support_booking", {
    p_availability_id: body.availabilityId,
    p_call_type: body.callType,
    p_consent: true,
  });
  if (error || !bookingId) {
    const message = error?.message || "";
    const unavailable = message.includes("slot_unavailable") || message.includes("duplicate key");
    return NextResponse.json(
      { error: unavailable ? "That time is no longer available. Choose another time." : "The booking could not be created." },
      { status: unavailable ? 409 : 400 }
    );
  }
  return NextResponse.json({ bookingId }, { status: 201, headers: { "Cache-Control": "no-store" } });
}
