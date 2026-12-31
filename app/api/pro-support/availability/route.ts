import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const specialistId = request.nextUrl.searchParams.get("specialistId");
  if (!specialistId || !/^[0-9a-f-]{36}$/i.test(specialistId)) {
    return NextResponse.json({ error: "A valid specialist is required." }, { status: 400 });
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("specialist_availability")
    .select("id,starts_at,ends_at")
    .eq("specialist_id", specialistId)
    .eq("status", "available")
    .gt("starts_at", new Date().toISOString())
    .order("starts_at")
    .limit(40);
  if (error) {
    console.error("Specialist availability lookup failed:", error);
    return NextResponse.json({ error: "Available times are temporarily unavailable." }, { status: 503 });
  }
  return NextResponse.json({ slots: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
}
