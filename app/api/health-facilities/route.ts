import { NextResponse } from "next/server";

export const revalidate = 43200;

const GIS_QUERY = "https://infrastructure.space.gov.rw/server/rest/services/bug_Health_facilities/MapServer/0/query";

export async function GET() {
  try {
    const allFeatures: any[] = [];
    const pageSize = 2000;

    for (let offset = 0; offset < 10000; offset += pageSize) {
      const url = new URL(GIS_QUERY);
      url.search = new URLSearchParams({
        where: "1=1",
        outFields: "objectid,name,type,layer,district,sector,cell,lat,long,source",
        returnGeometry: "true",
        outSR: "4326",
        resultRecordCount: String(pageSize),
        resultOffset: String(offset),
        orderByFields: "name",
        f: "geojson",
      }).toString();

      const response = await fetch(url, { next: { revalidate: 43200 } });
      if (!response.ok) throw new Error("Rwanda GIS returned " + response.status);
      const data = await response.json();
      if (data.error) throw new Error(data.error.message || "GIS query failed");
      const page = Array.isArray(data.features) ? data.features : [];
      allFeatures.push(...page);
      if (page.length < pageSize) break;
    }

    const facilities = allFeatures.flatMap((feature: any) => {
      const p = feature.properties ?? {};
      const name = String(p.name ?? "").trim();
      const type = String(p.type ?? p.layer ?? "").trim();
      const classification = (type + " " + String(p.layer ?? "")).toLocaleLowerCase();
      const searchableName = name.toLocaleLowerCase();

      const isDistrictHospital = classification.includes("district hospital") || classification.includes("districts hospitals");
      const isReferralOrProvincial = classification.includes("referral") || classification.includes("reference") || classification.includes("provincial") || classification.includes("teaching hospital");
      const isHealthCentre = classification.includes("health center") || classification.includes("health centre") || classification.includes("health post") || classification.includes("family health");
      const isSpecialistMentalHealth = /mental|neuropsychi|psychotherapeut|caraes|isange|icyizere/i.test(searchableName + " " + classification);
      const isRbcMentalHealthProvider = /chuk|chub|butare university|kigali university teaching|rwanda military|kibungo|kibuye|ruhengeri/i.test(searchableName);
      if (!name || !(isDistrictHospital || isReferralOrProvincial || isHealthCentre || isSpecialistMentalHealth || isRbcMentalHealthProvider)) return [];

      const coords = feature.geometry?.coordinates ?? [];
      const latitude = Number(p.lat ?? coords[1]);
      const longitude = Number(p.long ?? coords[0]);
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return [];
      if (latitude < -3.2 || latitude > -0.8 || longitude < 28.5 || longitude > 31.2) return [];

      const category = (isSpecialistMentalHealth || isRbcMentalHealthProvider)
        ? "Ikigo gitanga serivisi za mental health"
        : isDistrictHospital
          ? "Ibitaro by'Akarere"
          : isReferralOrProvincial
            ? "Ibitaro by'icyitegererezo / ibyoherezwa"
            : "Ikigo nderabuzima";

      return [{
        id: String(p.objectid ?? name),
        name,
        type: category,
        district: String(p.district ?? ""),
        province: "",
        sector: String(p.sector ?? ""),
        cell: String(p.cell ?? ""),
        latitude,
        longitude,
        category,
        mentalHealthStatus: "Iyi registry ntihamya ko serivisi za mental health zihari kuri iki kigo. Baza ikigo cyangwa ubuyobozi bw'ubuzima wemeze serivisi zitangwa mbere yo kugisura.",
        source: String(p.source || "Rwanda Health Facilities GIS — Ministry of Health"),
      }];
    });

    const unique = Array.from(new Map(facilities.map((item: any) => [item.id, item])).values());
    return NextResponse.json(
      { facilities: unique, count: unique.length, source: "Rwanda Health Facilities GIS / Ministry of Health" },
      { headers: { "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400" } }
    );
  } catch (error) {
    console.error("Rwanda health facility lookup failed:", error);
    return NextResponse.json(
      { error: "Amakuru y'ibigo by'ubuzima ntiyabonetse muri aka kanya. Ongera ugerageze nyuma." },
      { status: 502 }
    );
  }
}
