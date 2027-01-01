import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type FacilityRow = {
  id: string;
  name: string;
  description: string | null;
  district: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  phone: string | null;
  website: string | null;
  province: string | null;
  sector: string | null;
  cell: string | null;
  facility_type: string | null;
  services: string[] | null;
  description_rw: string | null;
  description_en: string | null;
  description_fr: string | null;
  source_name: string | null;
  source_url: string | null;
  source_verified_at: string | null;
  facility_code: string | null;
};

function validCoordinates(latitude: number, longitude: number) {
  return Number.isFinite(latitude) && Number.isFinite(longitude) &&
    latitude >= -3.2 && latitude <= -0.8 &&
    longitude >= 28.5 && longitude <= 31.2;
}

function classify(type: string, services: string[]) {
  if (services.some((service) => /mental health|psych|ubuzima bwo mu mutwe/i.test(service))) {
    return "Ikigo gitanga serivisi za mental health";
  }
  if (/district/i.test(type)) return "Ibitaro by'Akarere";
  if (/referral|provincial|teaching|specialized|specialised|national/i.test(type)) {
    return "Ibitaro by'icyitegererezo / ibyoherezwa";
  }
  if (/hospital/i.test(type)) return "Ibitaro";
  return "Ikigo nderabuzima";
}

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return NextResponse.json(
      { error: "Supabase server credentials are not configured.", facilities: [], count: 0 },
      { status: 503 }
    );
  }

  const supabase = createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data, error } = await supabase
    .from("support_locations")
    .select(
      "id,name,description,district,address,latitude,longitude,phone,website,province,sector,cell,facility_type,services,description_rw,description_en,description_fr,source_name,source_url,source_verified_at,facility_code"
    )
    .eq("is_verified", true)
    .eq("is_published", true)
    .not("latitude", "is", null)
    .not("longitude", "is", null)
    .order("district", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error("Supabase Help Map query failed:", error.message);
    return NextResponse.json(
      { error: "Ntibyashobotse gusoma amakuru y'ibigo muri database.", facilities: [], count: 0 },
      { status: 500 }
    );
  }

  const rows = (data ?? []) as FacilityRow[];
  const facilities = rows.flatMap((item) => {
    const latitude = Number(item.latitude);
    const longitude = Number(item.longitude);
    if (!item.name?.trim() || !item.district?.trim() || !validCoordinates(latitude, longitude)) return [];

    const services = Array.isArray(item.services) ? item.services.filter((value) => typeof value === "string") : [];
    const type = item.facility_type?.trim() || "Health facility";

    return [{
      id: item.id,
      name: item.name,
      type,
      district: item.district,
      province: item.province ?? "",
      sector: item.sector ?? "",
      cell: item.cell ?? "",
      address: item.address ?? "",
      phone: item.phone ?? "",
      website: item.website ?? "",
      services,
      description: item.description ?? "",
      description_rw: item.description_rw ?? "",
      description_en: item.description_en ?? "",
      description_fr: item.description_fr ?? "",
      latitude,
      longitude,
      category: classify(type, services),
      mentalHealthStatus: services.length ? services.join(" · ") : "Baza ikigo wemeze serivisi zihari.",
      source: item.source_name ?? "E-Kizere verified facility",
      sourceUrl: item.source_url ?? "",
      sourceVerifiedAt: item.source_verified_at,
      facilityCode: item.facility_code ?? "",
      curated: true,
    }];
  });

  return NextResponse.json(
    { facilities, count: facilities.length, sources: { database: facilities.length }, warning: null },
    { headers: { "Cache-Control": "no-store" } }
  );
}
