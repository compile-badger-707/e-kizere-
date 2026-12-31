import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("support_specialists")
    .select("id,display_name,professional_title,bio,languages")
    .eq("verification_status", "verified")
    .eq("is_active", true)
    .order("display_name");
  if (error) {
    console.error("Verified specialist lookup failed:", error);
    return NextResponse.json({ error: "Specialists are temporarily unavailable." }, { status: 503 });
  }
  return NextResponse.json({ specialists: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
}
