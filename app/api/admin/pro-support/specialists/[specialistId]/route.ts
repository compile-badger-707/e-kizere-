import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function PATCH(request: NextRequest, context: { params: Promise<{ specialistId: string }> }) {
  const { specialistId } = await context.params;
  if (!/^[0-9a-f-]{36}$/i.test(specialistId)) return NextResponse.json({ error: "Invalid specialist." }, { status: 400 });
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", auth.user.id).maybeSingle();
  if (profile?.role !== "admin") return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  let body: { action?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid action." }, { status: 400 }); }
  const status = body.action === "verify" ? "verified" : body.action === "reject" ? "rejected" : body.action === "suspend" ? "suspended" : null;
  if (!status) return NextResponse.json({ error: "Unknown verification action." }, { status: 400 });
  const admin = createAdminClient();
  const { data, error } = await admin.from("support_specialists").update({
    verification_status: status,
    is_active: status === "verified",
    verified_by: status === "verified" ? auth.user.id : null,
    verified_at: status === "verified" ? new Date().toISOString() : null,
    updated_at: new Date().toISOString(),
  }).eq("id", specialistId).select("id,verification_status,is_active").single();
  if (error) return NextResponse.json({ error: "The specialist status could not be updated." }, { status: 503 });
  return NextResponse.json({ specialist: data });
}
