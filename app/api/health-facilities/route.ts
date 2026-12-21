import { NextResponse } from "next/server";

export const revalidate = 60 * 60 * 12;

const SERVICE = "https://gh.space.gov.rw/server/rest/services/Health_Facilities/FeatureServer";
const LAYERS = [
  { id: 0, label: "Ibitaro by'uturere" },
  { id: 1, label: "Ibigo nderabuzima" },
  { id: 2, label: "Amavuriro mato" },
  { id: 3, label: "Farumasi" },
  { id: 4, label: "Amavuriro yigenga" },
  { id: 5, label: "Ibitaro by'intara" },
  { id: 6, label: "Ibitaro by'igihugu" },
];

export async function GET() {
  try {
    const all: Array<{
      id: string; name: string; type: string; district: string; province: string;
      latitude: number; longitude: number; category: string; source: string;
    }> = [];

    for (const layer of LAYERS) {
      let offset = 0;
      for (let page = 0; page < 10; page += 1) {
        const url = new URL(SERVICE + "/" + layer.id + "/query");
        url.search = new URLSearchParams({
          where: "1=1",
          outFields: "objectid,facility_code,facility_name,province_name,district_name,latitude,longitude,type,category",
          returnGeometry: "true",
          outSR: "4326",
          resultOffset: String(offset),
          resultRecordCount: "2000",
          orderByFields: "facility_name",
          f: "geojson",
        }).toString();

        const response = await fetch(url, { next: { revalidate: 43200 } });
        if (!response.ok) throw new Error("GIS source returned " + response.status);
        const data = await response.json();
        if (data.error) throw new Error(data.error.message || "GIS query failed");
        const features = Array.isArray(data.features) ? data.features : [];

        for (const feature of features) {
          const p = feature.properties ?? {};
          const coords = feature.geometry?.coordinates ?? [];
          const latitude = Number(p.latitude ?? coords[1]);
          const longitude = Number(p.longitude ?? coords[0]);
          const name = String(p.facility_name ?? "").trim();
          if (!name || !Number.isFinite(latitude) || !Number.isFinite(longitude)) continue;
          if (latitude < -3.2 || latitude > -0.8 || longitude < 28.5 || longitude > 31.2) continue;
          all.push({
            id: layer.id + "-" + (p.objectid ?? p.facility_code ?? all.length),
            name,
            type: String(p.type || p.category || layer.label),
            district: String(p.district_name || ""),
            province: String(p.province_name || ""),
            latitude,
            longitude,
            category: String(p.category || ""),
            source: "Rwanda Health Facilities GIS",
          });
        }
        offset += features.length;
        if (features.length < 2000) break;
      }
    }

    const unique = Array.from(new Map(all.map((item) => [item.id, item])).values());
    return NextResponse.json(
      { facilities: unique, count: unique.length, source: "Rwanda Health Facilities GIS" },
      { headers: { "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400" } }
    );
  } catch (error) {
    console.error("Health facilities lookup failed:", error);
    return NextResponse.json(
      { error: "Amakuru y'ibigo by'ubuzima ntiyabonetse muri aka kanya. Ongera ugerageze nyuma." },
      { status: 502 }
    );
  }
}
