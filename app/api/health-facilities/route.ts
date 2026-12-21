import { NextResponse } from "next/server";

export const revalidate = 60 * 60 * 12;

const GIS_QUERY = "https://infrastructure.space.gov.rw/server/rest/services/bug_Health_facilities/MapServer/0/query";

export async function GET() {
  try {
    const url = new URL(GIS_QUERY);
    url.search = new URLSearchParams({
      where: "1=1",
      outFields: "objectid,name,type,district,sector,cell,lat,long,source",
      returnGeometry: "true",
      outSR: "4326",
      resultRecordCount: "2000",
      orderByFields: "name",
      f: "geojson",
    }).toString();

    const response = await fetch(url, { next: { revalidate: 43200 } });
    if (!response.ok) throw new Error("GIS source returned " + response.status);
    const data = await response.json();
    if (data.error) throw new Error(data.error.message || "GIS query failed");

    const features = Array.isArray(data.features) ? data.features : [];
    const hospitals = features.flatMap((feature: any) => {
      const p = feature.properties ?? {};
      const name = String(p.name ?? "").trim();
      const type = String(p.type ?? "").trim();
      const category = type.toLocaleLowerCase();
      const isHospital = category.includes("hospital") || category.includes("referral");
      if (!name || !isHospital) return [];

      const coords = feature.geometry?.coordinates ?? [];
      const latitude = Number(p.lat ?? coords[1]);
      const longitude = Number(p.long ?? coords[0]);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return [];
      if (latitude < -3.2 || latitude > -0.8 || longitude < 28.5 || longitude > 31.2) return [];

      return [{
        id: String(p.objectid ?? name),
        name,
        type,
        district: String(p.district ?? ""),
        province: "",
        latitude,
        longitude,
        category: type,
        source: String(p.source || "Rwanda Health Facilities GIS"),
        sector: String(p.sector || ""),
      }];
    });

    const unique = Array.from(new Map(hospitals.map((item: any) => [item.id, item])).values());
    return NextResponse.json(
      { facilities: unique, count: unique.length, source: "Rwanda Health Facilities GIS" },
      { headers: { "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400" } }
    );
  } catch (error) {
    console.error("Hospital map lookup failed:", error);
    return NextResponse.json(
      { error: "Amakuru y'ibitaro ntiyabonetse muri aka kanya. Ongera ugerageze nyuma." },
      { status: 502 }
    );
  }
}
