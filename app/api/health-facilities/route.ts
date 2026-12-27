import { NextResponse } from "next/server";

export const revalidate = 43200;

const GIS_BASES = [
  "https://gis.rbc.gov.rw/server/rest/services/Public_Health_Facilities_Mapping1_MIL1/MapServer",
  "https://www.gis.rbc.gov.rw/server/rest/services/Public_Health_Facilities_Mapping1_MIL1/MapServer",
];

type LayerConfig = {
  id: number;
  fields: string;
  nameField: string;
  layerType: "hospital" | "health-post" | "health-centre";
};

const LAYERS: LayerConfig[] = [
  { id: 0, fields: "OBJECTID,Hospital_Name,Province,District,Latitude,Longitude,Type,Sector", nameField: "Hospital_Name", layerType: "hospital" },
  { id: 2, fields: "OBJECTID,Health_Center,Province,District,Latitude,Longitude,Sector", nameField: "Health_Center", layerType: "health-post" },
  { id: 4, fields: "OBJECTID,Health_Center_Name,Province,District,Latitude,Longitude,Sector", nameField: "Health_Center_Name", layerType: "health-centre" },
];

function readCoordinate(attribute: unknown, geometryValue: unknown) {
  const fromAttribute = attribute === null || attribute === undefined || attribute === "" ? NaN : Number(attribute);
  const fromGeometry = geometryValue === null || geometryValue === undefined ? NaN : Number(geometryValue);
  return Number.isFinite(fromAttribute) ? fromAttribute : fromGeometry;
}

async function requestLayer(config: LayerConfig) {
  const pageSize = 1000;
  const features: any[] = [];
  let successfulBase = "";

  for (let offset = 0; offset < 20000; offset += pageSize) {
    let pageData: any = null;
    let lastError: unknown;

    for (const base of GIS_BASES) {
      try {
        const url = new URL(`${base}/${config.id}/query`);
        url.search = new URLSearchParams({
          where: "1=1",
          outFields: config.fields,
          returnGeometry: "true",
          outSR: "4326",
          resultRecordCount: String(pageSize),
          resultOffset: String(offset),
          orderByFields: "OBJECTID",
          f: "json",
        }).toString();

        const response = await fetch(url, {
          signal: AbortSignal.timeout(25000),
          next: { revalidate: 43200 },
          headers: { Accept: "application/json" },
        });
        const body = await response.text();
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${body.slice(0, 180)}`);

        const parsed = JSON.parse(body);
        if (parsed.error) throw new Error(parsed.error.message || "ArcGIS query failed");
        if (!Array.isArray(parsed.features)) throw new Error("ArcGIS response has no features array");

        pageData = parsed;
        successfulBase = base;
        break;
      } catch (error) {
        lastError = error;
      }
    }

    if (!pageData) {
      throw new Error(`Layer ${config.id}: ${lastError instanceof Error ? lastError.message : "No response from RBC GIS"}`);
    }

    const page = pageData.features as any[];
    features.push(...page);
    if (page.length < pageSize || pageData.exceededTransferLimit === false) break;
  }

  return features.map((feature: any) => {
    const p = feature.attributes ?? {};
    const geometry = feature.geometry ?? {};
    const name = String(p[config.nameField] ?? "").trim();
    const latitude = readCoordinate(p.Latitude, geometry.y);
    const longitude = readCoordinate(p.Longitude, geometry.x);

    if (
      !name ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -3.2 ||
      latitude > -0.8 ||
      longitude < 28.5 ||
      longitude > 31.2
    ) return null;

    const rawType = String(p.Type ?? "").trim();
    const searchable = `${name} ${rawType}`.toLocaleLowerCase();
    const isMentalHealth = /mental|neuropsychi|psychotherapeut|caraes|isange|icyizere/i.test(searchable);
    const isDistrictHospital = config.layerType === "hospital" && /district/i.test(rawType);
    const isReferralOrProvincial = config.layerType === "hospital" && /referral|provincial|teaching|specialized|specialised|national/i.test(rawType);

    const category = isMentalHealth
      ? "Ikigo gitanga serivisi za mental health"
      : isDistrictHospital
        ? "Ibitaro by'Akarere"
        : config.layerType === "hospital" && isReferralOrProvincial
          ? "Ibitaro by'icyitegererezo / ibyoherezwa"
          : "Ikigo nderabuzima";

    return {
      id: `${config.id}-${String(p.OBJECTID ?? name)}`,
      name,
      type: rawType || category,
      district: String(p.District ?? ""),
      province: String(p.Province ?? ""),
      sector: String(p.Sector ?? ""),
      cell: "",
      latitude,
      longitude,
      category,
      mentalHealthStatus: "Iyi registry yerekana aho ikigo giherereye n'icyiciro cyacyo gusa. Ntihamya ko serivisi za mental health zihari. Baza ikigo cyangwa ubuyobozi bw'ubuzima wemeze serivisi zitangwa mbere yo kugisura.",
      source: "Rwanda Biomedical Centre (RBC) — Public Health Facilities Mapping",
    };
  }).filter(Boolean);
}

export async function GET() {
  const results = await Promise.allSettled(LAYERS.map(requestLayer));
  const facilities = results.flatMap((result) => result.status === "fulfilled" ? result.value : []);
  const failures = results.flatMap((result, index) =>
    result.status === "rejected"
      ? [`Layer ${LAYERS[index].id}: ${result.reason instanceof Error ? result.reason.message : "unknown error"}`]
      : []
  );
  const unique = Array.from(new Map(facilities.map((item: any) => [item.id, item])).values());

  if (unique.length === 0) {
    console.error("Rwanda health facility lookup failed:", failures);
    return NextResponse.json(
      { error: "Amakuru y'ibigo by'ubuzima ntiyabonetse. Serivisi y'amakuru ya RBC ntiyasubije neza; ongera ugerageze nyuma.", diagnostics: failures },
      { status: 502 }
    );
  }

  if (failures.length) console.warn("Some RBC facility layers could not be loaded:", failures);

  return NextResponse.json(
    {
      facilities: unique,
      count: unique.length,
      source: "Rwanda Biomedical Centre (RBC) — Public Health Facilities Mapping",
      ...(failures.length ? { warnings: failures } : {}),
    },
    { headers: { "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400" } }
  );
}
