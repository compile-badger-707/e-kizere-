import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// Help Map is powered by E-Kizere's own curated Supabase records.
// Third-party GIS is deliberately not queried at request time.
export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("support_locations")
      .select(
        "id,name,description,district,province,sector,cell,address,latitude,longitude,phone,website,facility_type,ownership,services,description_rw,description_en,description_fr,source_name,source_url,source_verified_at"
      )
      .eq("is_verified", true)
      .eq("is_published", true)
      .not("latitude", "is", null)
      .not("longitude", "is", null)
      .order("district", { ascending: true })
      .order("name", { ascending: true });

    if (error) {
      console.error("Help Map Supabase lookup failed:", error);
      return NextResponse.json(
        { error: "Help Map facility records could not be loaded." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    const facilities = (data ?? []).map((item) => ({
      id: item.id,
      name: item.name,
      type: item.facility_type || "Health facility",
      category: item.facility_type || "Health facility",
      district: item.district,
      province: item.province || "",
      sector: item.sector || "",
      cell: item.cell || "",
      address: item.address || "",
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
      phone: item.phone || "",
      website: item.website || "",
      ownership: item.ownership || "",
      services: item.services || [],
      description: item.description || "",
      description_rw: item.description_rw || "",
      description_en: item.description_en || "",
      description_fr: item.description_fr || "",
      source: item.source_name || "E-Kizere verified facility record",
      sourceUrl: item.source_url || "",
      sourceVerifiedAt: item.source_verified_at || null,
    }));

    return NextResponse.json(
      { facilities, count: facilities.length, source: "E-Kizere Supabase" },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    console.error("Help Map facility lookup failed:", error);
    return NextResponse.json(
      { error: "Help Map facility records could not be loaded." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
