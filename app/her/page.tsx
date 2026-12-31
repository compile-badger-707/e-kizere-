import { createClient } from "@/lib/supabase/server";
import HERContent from "./HERContent";
import HERAccessNotice from "./HERAccessNotice";

export default async function HERPage() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError) return <HERAccessNotice status="error" />;
  if (!user) return <HERAccessNotice status="signed-out" />;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("gender")
    .eq("id", user.id)
    .maybeSingle();

  if (error) return <HERAccessNotice status="error" />;
  if (profile?.gender !== "female") return <HERAccessNotice status="denied" />;

  return <HERContent />;
}
