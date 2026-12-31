import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

async function isAdmin() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return null;
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", auth.user.id).maybeSingle();
  return profile?.role === "admin" ? { user: auth.user, admin: createAdminClient() } : null;
}

export async function GET() {
  const access = await isAdmin();
  if (!access) return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  const { data, error } = await access.admin.from("support_specialists")
    .select("id,profile_id,display_name,professional_title,bio,languages,credentials,verification_status,is_active,created_at")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: "Specialists could not be loaded." }, { status: 503 });
  return NextResponse.json({ specialists: data ?? [] }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const access = await isAdmin();
  if (!access) return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  let body: any;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid specialist details." }, { status: 400 }); }
  if (!/^[0-9a-f-]{36}$/i.test(body.profileId || "") ||
      typeof body.displayName !== "string" || body.displayName.trim().length < 2 ||
      typeof body.professionalTitle !== "string" || body.professionalTitle.trim().length < 2 ||
      typeof body.credentials !== "string" || body.credentials.trim().length < 3) {
    return NextResponse.json({ error: "Profile ID, name, professional title and credentials are required." }, { status: 400 });
  }
  const languages = Array.isArray(body.languages) ? body.languages.filter((v: string) => ["rw","en","fr"].includes(v)) : ["rw"];
  const { data, error } = await access.admin.from("support_specialists").insert({
    profile_id: body.profileId,
    display_name: body.displayName.trim(),
    professional_title: body.professionalTitle.trim(),
    bio: typeof body.bio === "string" ? body.bio.trim().slice(0,1200) : "",
    credentials: body.credentials.trim().slice(0,2000),
    languages: languages.length ? languages : ["rw"],
    verification_status: "pending",
    is_active: false,
  }).select("id,display_name,professional_title,verification_status").single();
  if (error) return NextResponse.json({ error: "The specialist profile could not be created. Check the profile ID and duplicate records." }, { status: 409 });
  return NextResponse.json({ specialist: data }, { status: 201 });
}
