import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// National Rwanda public health-facility dataset maintained by RBC.
// The previous bug_Health_facilities service is a Bugesera-only project.
const GIS_BASE =
  "https://gis.rbc.gov.rw/server/rest/services/Public_Health_Facilities_Mapping1_MIL1/MapServer";

type LayerConfig = {
  id: number;
  fields: string;
  nameField: string;
  layerType: "hospital" | "health-post" | "health-centre";
};

const LAYERS: LayerConfig[] = [
  {
    id: 0,
    fields: "*",
    nameField: "Hospital_Name",
    layerType: "hospital",
  },
  {
    id: 2,
    fields: "*",
    nameField: "Health_Center",
    layerType: "health-post",
  },
  {
    id: 4,
    fields: "*",
    nameField: "Health_Center_Name",
    layerType: "health-centre",
  },
];

function normalizeFieldName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function readAttribute(properties: Record<string, unknown>, candidates: string[]) {
  const entries = Object.entries(properties ?? {});
  for (const candidate of candidates) {
    const expected = normalizeFieldName(candidate);
    const match = entries.find(([key]) => normalizeFieldName(key) === expected);
    if (match?.[1] !== undefined && match[1] !== null && String(match[1]).trim() !== "") {
      return match[1];
    }
  }
  return "";
}

async function fetchLayer(config: LayerConfig) {
  const allFeatures: any[] = [];
  const pageSize = 2000;

  for (let offset = 0; offset < 20000; offset += pageSize) {
    const url = new URL(`${GIS_BASE}/${config.id}/query`);
    url.search = new URLSearchParams({
      where: "1=1",
      outFields: config.fields,
      returnGeometry: "true",
      outSR: "4326",
      resultRecordCount: String(pageSize),
      resultOffset: String(offset),
      orderByFields: "OBJECTID",
      f: "geojson",
    }).toString();

    const response = await fetch(url, { signal: AbortSignal.timeout(12000), cache: "no-store" });
    if (!response.ok) {
      throw new Error(`RBC GIS layer ${config.id} returned ${response.status}`);
    }

    const responseText = await response.text();
    let data: any;
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error(`RBC GIS layer ${config.id} did not return valid JSON`);
    }
    if (data.error) {
      throw new Error(data.error.message || `RBC GIS layer ${config.id} query failed`);
    }

    const page = Array.isArray(data.features) ? data.features : [];
    allFeatures.push(...page);
    if (page.length < pageSize) break;
  }

  return allFeatures.map((feature: any) => {
    const p = feature.properties ?? {};
    const name = String(readAttribute(p, [config.nameField, "Name", "Facility_Name", "FacilityName"]) ?? "").trim();
    const coords = feature.geometry?.coordinates ?? [];
    const latitude = Number(readAttribute(p, ["Latitude", "Lat"]) || coords[1]);
    const longitude = Number(readAttribute(p, ["Longitude", "Long", "Lon"]) || coords[0]);
    if (
      !name ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -3.2 ||
      latitude > -0.8 ||
      longitude < 28.5 ||
      longitude > 31.2
    ) {
      return null;
    }

    const rawType = String(readAttribute(p, ["Type", "Facility_Type", "Hospital_Type"]) ?? "").trim();
    const searchable = `${name} ${rawType}`.toLocaleLowerCase();
    const isMentalHealth = /mental|neuropsychi|psychotherapeut|caraes|isange|icyizere/i.test(searchable);
    const isDistrictHospital = config.layerType === "hospital" && /district/i.test(rawType);
    const isReferralOrProvincial =
      config.layerType === "hospital" &&
      /referral|provincial|teaching|specialized|specialised|national/i.test(rawType);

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
      photoUrl: String(readAttribute(p, ["Photo_URL", "PhotoUrl", "Image_URL", "ImageUrl", "Facility_Photo", "Photo"]) || "").trim() || undefined,
      district: String(readAttribute(p, [
        "District", "District_Name", "DistrictName", "District Name", "DISTRICT",
        "ADM2_EN", "ADM2", "Admin2", "Admin_District", "District_1",
      ]) ?? "").trim(),
      province: String(readAttribute(p, ["Province", "Province_Name", "ProvinceName", "ProvinceRegion"]) ?? "").trim(),
      sector: String(readAttribute(p, ["Sector", "Sector_Name", "SectorName"]) ?? "").trim(),
      cell: "",
      latitude,
      longitude,
      category,
      mentalHealthStatus:
        "Iyi registry yerekana aho ikigo giherereye n'icyiciro cyacyo gusa. Ntihamya ko serivisi za mental health zihari. Baza ikigo cyangwa ubuyobozi bw'ubuzima wemeze serivisi zitangwa mbere yo kugisura.",
      source: "Rwanda Biomedical Centre (RBC) — Public Health Facilities Mapping",
    };
  }).filter(Boolean);
}

export async function GET() {
  try {
    // RBC's public GIS can temporarily return 503 or time out. Do not let one
    // unavailable layer break the entire map or the production build.
    const layerResults = await Promise.allSettled(LAYERS.map(fetchLayer));
    const facilities = layerResults.flatMap((result, index) => {
      if (result.status === "fulfilled") return result.value;
      console.error(`RBC GIS layer ${LAYERS[index].id} unavailable:`, result.reason);
      return [];
    }) as any[];
    if (facilities.length === 0) {
      return NextResponse.json(
        { facilities: [], count: 0, warning: "RBC facility data is temporarily unavailable.", source: "Rwanda Biomedical Centre (RBC) — Public Health Facilities Mapping" },
        { status: 200, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
      );
    }
    const unique = Array.from(
      new Map(facilities.map((item) => [item.id, item])).values()
    );

    return NextResponse.json(
      {
        facilities: unique,
        count: unique.length,
        source: "Rwanda Biomedical Centre (RBC) — Public Health Facilities Mapping",
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    console.error("Rwanda health facility lookup failed:", error);
    return NextResponse.json(
      {
        error:
          "Amakuru y'ibigo by'ubuzima ntiyabonetse muri aka kanya. Ongera ugerageze nyuma.",
      },
      { status: 502 }
    );
  }
}
