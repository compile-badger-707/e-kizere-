import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(_request: Request, context: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(bookingId)) return NextResponse.json({ error: "Invalid booking." }, { status: 400 });
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { data, error } = await supabase.rpc("decline_support_booking", { p_booking_id: bookingId });
  if (error || data !== true) return NextResponse.json({ error: "This booking cannot be declined by this account." }, { status: 403 });
  return NextResponse.json({ declined: true });
}
