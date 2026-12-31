import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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
    fields: "OBJECTID,Hospital_Name,Province,District,Latitude,Longitude,Type,Sector",
    nameField: "Hospital_Name",
    layerType: "hospital",
  },
  {
    id: 2,
    fields: "OBJECTID,Health_Center,Province,District,Latitude,Longitude,Sector",
    nameField: "Health_Center",
    layerType: "health-post",
  },
  {
    id: 4,
    fields: "OBJECTID,Health_Center_Name,Province,District,Latitude,Longitude,Sector",
    nameField: "Health_Center_Name",
    layerType: "health-centre",
  },
];

function validCoordinates(latitude: number, longitude: number) {
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -3.2 &&
    latitude <= -0.8 &&
    longitude >= 28.5 &&
    longitude <= 31.2
  );
}

function normalize(value: unknown) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function classify(type: string, services: string[] = []) {
  if (
    services.some((service) =>
      /mental health|psych|ubuzima bwo mu mutwe/i.test(service)
    )
  ) {
    return "Ikigo gitanga serivisi za mental health";
  }

  if (/district/i.test(type)) return "Ibitaro by'Akarere";

  if (/referral|provincial|teaching|specialized|specialised|national/i.test(type)) {
    return "Ibitaro by'icyitegererezo / ibyoherezwa";
  }

  return "Ikigo nderabuzima";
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

    const response = await fetch(url, {
      signal: AbortSignal.timeout(12000),
      cache: "no-store",
    });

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

  return allFeatures
    .map((feature: any) => {
      const properties = feature.properties ?? {};
      const name = String(properties[config.nameField] ?? "").trim();
      const coordinates = feature.geometry?.coordinates ?? [];
      const latitude = Number(properties.Latitude ?? coordinates[1]);
      const longitude = Number(properties.Longitude ?? coordinates[0]);

      if (!name || !validCoordinates(latitude, longitude)) return null;

      const rawType = String(properties.Type ?? config.layerType).trim();
      return {
        id: `rbc-${config.id}-${String(properties.OBJECTID ?? normalize(name))}`,
        name,
        type: rawType,
        district: String(properties.District ?? ""),
        province: String(properties.Province ?? ""),
        sector: String(properties.Sector ?? ""),
        cell: "",
        latitude,
        longitude,
        category: classify(rawType),
        mentalHealthStatus:
          "Registry yerekana aho ikigo giherereye n'icyiciro cyacyo gusa. Ntihamya ko serivisi za mental health zihari. Baza ikigo cyangwa ubuyobozi bw'ubuzima wemeze serivisi zitangwa mbere yo kugisura.",
        source: "Rwanda Biomedical Centre (RBC) — Public Health Facilities Mapping",
      };
    })
    .filter(Boolean);
}

async function fetchCuratedFacilities() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error("Supabase server credentials are not configured.");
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
    .not("longitude", "is", null);

  if (error) throw new Error(`Supabase facilities: ${error.message}`);

  return (data ?? [])
    .map((item: any) => {
      const latitude = Number(item.latitude);
      const longitude = Number(item.longitude);
      if (!item.name || !validCoordinates(latitude, longitude)) return null;

      const services = Array.isArray(item.services) ? item.services : [];
      const type = String(item.facility_type ?? "Health facility");

      return {
        id: `supabase-${item.id}`,
        name: item.name,
        type,
        district: item.district ?? "",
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
        mentalHealthStatus: services.length
          ? services.join(" · ")
          : "Baza ikigo wemeze serivisi zihari.",
        source: item.source_name ?? "E-Kizere verified facility",
        sourceUrl: item.source_url ?? "",
        sourceVerifiedAt: item.source_verified_at ?? null,
        facilityCode: item.facility_code ?? "",
        curated: true,
      };
    })
    .filter(Boolean);
}

function mergeFacilities(rbc: any[], curated: any[]) {
  const results = new Map<string, any>();

  for (const item of rbc) {
    const key = `${normalize(item.name)}-${normalize(item.district)}`;
    results.set(key, item);
  }

  // Only verified and published E-Kizere records reach this merge.
  // They take priority when they duplicate an RBC registry entry.
  for (const item of curated) {
    const key = `${normalize(item.name)}-${normalize(item.district)}`;
    results.set(key, item);
  }

  return Array.from(results.values());
}

export async function GET() {
  const warnings: string[] = [];

  const [gisResult, curatedResult] = await Promise.all([
    Promise.allSettled(LAYERS.map(fetchLayer)),
    fetchCuratedFacilities().then(
      (value) => ({ status: "fulfilled" as const, value }),
      (reason) => ({ status: "rejected" as const, reason })
    ),
  ]);

  const rbcFacilities: any[] = [];
  gisResult.forEach((result, index) => {
    if (result.status === "fulfilled") {
      rbcFacilities.push(...result.value);
    } else {
      console.error(`RBC GIS layer ${LAYERS[index].id} unavailable:`, result.reason);
      warnings.push(`RBC GIS layer ${LAYERS[index].id} is temporarily unavailable.`);
    }
  });

  let curatedFacilities: any[] = [];
  if (curatedResult.status === "fulfilled") {
    curatedFacilities = curatedResult.value;
  } else {
    console.error("Curated Supabase facilities unavailable:", curatedResult.reason);
    warnings.push("E-Kizere verified facility data is temporarily unavailable.");
  }

  const facilities = mergeFacilities(rbcFacilities, curatedFacilities);

  return NextResponse.json(
    {
      facilities,
      count: facilities.length,
      sources: {
        rbc: rbcFacilities.length,
        eKizereVerified: curatedFacilities.length,
      },
      warning: warnings.length ? warnings.join(" ") : null,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
