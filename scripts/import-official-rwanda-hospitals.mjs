/** One-time Rwanda hospital import for E-Kizere Help Map.
 * Safe by default: dry-run only. --apply inserts/updates records as UNVERIFIED and UNPUBLISHED.
 * An administrator must review each facility before it can appear on the public map.
 */
import process from "node:process";

const MOH_URL = "https://www.moh.gov.rw/affiliates-teaching-hospitals/hospitals";
const NISR_URL = "https://gis-server.statistics.gov.rw/server/rest/services/Hosted/Health_Establishments_hospital/FeatureServer/14";
const QUERY = NISR_URL + "/query?where=1%3D1&outFields=objectid_1,hf_name,hf_type,province,district,sector,latitude,longitude&returnGeometry=false&outSR=4326&f=json";

const hospitals = [
["Kacyiru District Hospital","District Hospital","Gasabo","Kacyiru","Kibaza"],
["Kibagabaga Level Two Teaching Hospital","Level Two Teaching Hospital","Gasabo","Kimironko","Kibagabaga"],
["Kigali Mental Health Referral Center","Specialized Hospital","Gasabo","Kinyinya","Murama"],
["King Faisal Hospital","Teaching Hospital","Gasabo","Kacyiru","Kamatamu"],
["Ndera Neuropsychiatric Hospital","Teaching Hospital","Gasabo","Ndera","Kibenga"],
["Inkurunziza Orthopedic Specialized Hospital","Specialized hospital","Kicukiro","Gikondo","Kanserege"],
["Masaka District Hospital","District Hospital","Kicukiro","Masaka","Cyimo"],
["Rwanda Military Referral and Teaching Hospital","Teaching Hospital","Kicukiro","Nyarugunga","Kamashashi"],
["Kigali University Teaching Hospital (CHUK)","University Teaching Hospital","Nyarugenge","Nyarugenge","Kiyovu"],
["Muhima District Hospital","District Hospital","Nyarugenge","Muhima","Amahoro"],
["Nyarugenge District Hospital","District Hospital","Nyarugenge","Nyamirambo","Cyivugiza"],
["Nyamata Level Two Teaching Hospital","Level Two Teaching Hospital","Bugesera","Nyamata","Kayumba"],
["Rilima Orthopedic Specialized Hospital","Specialized Hospital","Bugesera","Rilima","Kimaranzara"],
["Kiziguro District Hospital","District Hospital","Gatsibo","Kiziguro","Agakomeye"],
["Ngarama District Hospital","District Hospital","Gatsibo","Ngarama","Ngarama"],
["Gahini District Hospital","District Hospital","Kayonza","Gahini","Urugarama"],
["Rwinkwavu District Hospital","District Hospital","Kayonza","Rwinkwavu","Nkondo"],
["Kirehe District Hospital","District Hospital","Kirehe","Kirehe","Gahama"],
["Kibungo Level Two Teaching Hospital","Level Two Teaching Hospital","Ngoma","Kibungo","Karenge"],
["Gatunda District Hospital","District Hospital","Nyagatare","Gatunda","Nyamikamba"],
["Nyagatare District Hospital","District Hospital","Nyagatare","Nyagatare","Nyagatare"],
["Rwamagana Level Two Teaching Hospital","Level Two Teaching Hospital","Rwamagana","Kigabiro","Nyagasenyi"],
["Butaro Level Two Teaching Hospital","Level Two Teaching Hospital","Burera","Butaro","Rusumo"],
["Gatonde District Hospital","District Hospital","Gakenke","Mugunga","Gahinga"],
["Nemba District Hospital","District Hospital","Gakenke","Nemba","Mucaca"],
["Ruli District Hospital","District Hospital","Gakenke","Ruli","Ruli"],
["Byumba Level Two Teaching Hospital","Level Two Teaching Hospital","Gicumbi","Byumba","Nyarutarama"],
["Ruhengeri Level Two Teaching Hospital","Level Two Teaching Hospital","Musanze","Muhoza","Kigombe"],
["Kinihira Provincial Hospital","Provincial Hospital","Rulindo","Kinihira","Butunzi"],
["Rutongo District Hospital","District Hospital","Rulindo","Ngoma","Mugote"],
["Gakoma District Hospital","District Hospital","Gisagara","Mamba","Mamba"],
["Kibilizi District Hospital","District Hospital","Gisagara","Kibirizi","Kibirizi"],
["Butare University Teaching Hospital (CHUB)","University Teaching Hospital","Huye","Ngoma","Butare"],
["Huye Isange Rehabilitation Center","Specialized Hospital","Huye","Ngoma","Butare"],
["Kabutare District Hospital","District Hospital","Huye","Ngoma","Butare"],
["Remera-Rukoma District Hospital","District Hospital","Kamonyi","Rukoma","Remera"],
["Kabgayi Level Two Teaching Hospital","Level Two Teaching Hospital","Muhanga","Nyamabuye","Gahogo"],
["Nyabikenke District Hospital","District Hospital","Muhanga","Kiyumba","Ruhina"],
["Kaduha District Hospital","District Hospital","Nyamagabe","Kaduha","Kavumu"],
["Kigeme District Hospital","District Hospital","Nyamagabe","Gasaka","Kigeme"],
["HVP Gatagara Specialized Orthopedic & Rehabilitation Hospital","Specialized Hospital","Nyanza","Mukingo","Gatagara"],
["Nyanza District Hospital","District Hospital","Nyanza","Busasamana","Nyanza"],
["Munini District Hospital","District Hospital","Nyaruguru","Munini","Ngarurira"],
["Gitwe District Hospital","District Hospital","Ruhango","Bweramana","Murama"],
["Ruhango Provincial Hospital","Provincial Hospital","Ruhango","Kinazi","Burima"],
["Kibuye Referral Hospital","Referral Hospital","Karongi","Bwishyura","Kibuye"],
["Kirinda District Hospital","District Hospital","Karongi","Murambi","Shyembe"],
["Mugonero District Hospital","District Hospital","Karongi","Gishyita","Ngoma"],
["Kabaya District Hospital","District Hospital","Ngororero","Kabaya","Kabaya"],
["Muhororo District Hospital","District Hospital","Ngororero","Gatumba","Kamasiga"],
["Shyira District Hospital","District Hospital","Nyabihu","Shyira","Kanyamitana"],
["Bushenge Provincial Hospital","Provincial Hospital","Nyamasheke","Bushenge","Kagatamu"],
["Kibogora Level Two Teaching Hospital","Level Two Teaching Hospital","Nyamasheke","Kanjongo","Kibogora"],
["Gisenyi District Hospital","District Hospital","Rubavu","Gisenyi","Nengo"],
["Gihundwe District Hospital","District Hospital","Rusizi","Kamembe","Gihundwe"],
["Mibilizi District Hospital","District Hospital","Rusizi","Gashongo","Karemereye"],
["Murunda District Hospital","District Hospital","Rutsiro","Murunda","Mburamazi"]
];

const NISR_ALIASES = {
  "King Faisal Hospital": [
    "King Faisal"
  ],
  "Kibagabaga Level Two Teaching Hospital": [
    "Kibagabaga"
  ],
  "Ndera Neuropsychiatric Hospital": [
    "Caraes Ndera"
  ],
  "Rwanda Military Referral and Teaching Hospital": [
    "Rwanda Military Hospital"
  ],
  "Kigali University Teaching Hospital (CHUK)": [
    "Chuk"
  ],
  "Nyamata Level Two Teaching Hospital": [
    "Nyamata Hospital"
  ],
  "Kiziguro District Hospital": [
    "Kiziguro Dh"
  ],
  "Ngarama District Hospital": [
    "Ngarama"
  ],
  "Kibungo Level Two Teaching Hospital": [
    "Kibungorh"
  ],
  "Gatonde District Hospital": [
    "Gatond"
  ],
  "Byumba Level Two Teaching Hospital": [
    "Byumba"
  ],
  "Ruhengeri Level Two Teaching Hospital": [
    "Ruhengeri"
  ],
  "Butare University Teaching Hospital (CHUB)": [
    "Butare Chu"
  ],
  "Gisenyi District Hospital": [
    "Gisenyi"
  ],
  "Mibilizi District Hospital": [
    "Mibirizi"
  ]
};

function norm(v) {
  return String(v || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function slug(v) {
  return norm(v).replace(/\\s+/g, "-");
}
function env(name, fallback) {
  const value = process.env[name] || fallback;
  if (!value) throw new Error("Missing environment variable: " + name);
  return value.replace(/\\/$/, "");
}
function key(name, district, sector) {
  return [norm(name), norm(district), norm(sector)].join("|");
}
function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

async function main() {
  const apply = process.argv.includes("--apply");
  console.log("Downloading NISR hospital coordinates...");
  const response = await fetch(QUERY);
  if (!response.ok) throw new Error("NISR HTTP " + response.status);
  const payload = await response.json();
  if (payload.error) throw new Error(JSON.stringify(payload.error));

  const index = new Map();
  for (const feature of payload.features || []) {
    const a = feature.attributes || {};
    if (!a.hf_name || !a.district || !a.sector) continue;
    const lat = Number(a.latitude);
    const lng = Number(a.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
    const k = key(a.hf_name, a.district, a.sector);
    if (!index.has(k)) index.set(k, []);
    index.get(k).push(a);
  }

  const rows = [];
  const skipped = [];
  const usedCodes = new Set();

  for (const [name, type, district, sector, cell] of hospitals) {
    const candidateNames = [...new Set([...(NISR_ALIASES[name] || []), name])];
    let matchedName = "";
    let records = [];
    for (const candidate of candidateNames) {
      const found = index.get(key(candidate, district, sector)) || [];
      if (found.length) {
        matchedName = candidate;
        records = found;
        break;
      }
    }

    if (!records.length) {
      skipped.push(name + " — " + district + " / " + sector + " (no NISR name+district+sector match)");
      continue;
    }

    const valid = records.filter((a) => {
      const lat = Number(a.latitude);
      const lng = Number(a.longitude);
      return lat >= -2.9 && lat <= -1.1 && lng >= 28.7 && lng <= 30.9;
    });
    if (!valid.length) {
      skipped.push(name + " — matched NISR record has coordinates outside Rwanda");
      continue;
    }

    // NISR sometimes publishes several points for one facility. Collapse them into one
    // facility record using the median coordinate; never create one row per point.
    const latitude = median(valid.map((a) => Number(a.latitude)));
    const longitude = median(valid.map((a) => Number(a.longitude)));
    const facilityCode = "RW-HOSP-" + slug(district + "-" + sector + "-" + name);
    if (usedCodes.has(facilityCode)) {
      skipped.push(name + " — duplicate source-list facility code");
      continue;
    }
    usedCodes.add(facilityCode);

    rows.push({
      name,
      description: type + " — " + district + " District, Rwanda.",
      district,
      province: valid[0].province || "",
      sector,
      cell,
      latitude,
      longitude,
      facility_type: type,
      services: [],
      description_rw: "",
      description_en: "",
      description_fr: "",
      source_name: "Rwanda Ministry of Health public hospital directory + NISR Health Establishments GIS",
      source_url: MOH_URL + " | " + NISR_URL,
      // Deliberately null: an E-Kizere administrator has not yet reviewed this record.
      source_verified_at: null,
      facility_code: facilityCode,
      is_verified: false,
      is_published: false,
      _match: matchedName,
      _source_points: valid.length
    });
  }

  console.log("NISR points: " + (payload.features || []).length);
  console.log("Unique MOH facilities matched: " + rows.length);
  console.log("Skipped: " + skipped.length);
  for (const row of rows) {
    console.log("MATCH " + row.name + " <= " + row._match + " | " + row.district + " / " + row.sector +
      " | " + row.latitude.toFixed(6) + ", " + row.longitude.toFixed(6) +
      (row._source_points > 1 ? " | collapsed " + row._source_points + " NISR points" : ""));
    delete row._match;
    delete row._source_points;
  }
  for (const item of skipped) console.log("SKIP " + item);

  if (!apply) {
    console.log("DRY RUN ONLY. No database changes made. Review matches before using --apply.");
    return;
  }
  if (!rows.length) throw new Error("No valid source matches; no data written.");

  const base = env("NEXT_PUBLIC_SUPABASE_URL", process.env.SUPABASE_URL);
  const serviceKey = env("SUPABASE_SERVICE_ROLE_KEY");
  const write = await fetch(base + "/rest/v1/support_locations?on_conflict=facility_code", {
    method: "POST",
    headers: {
      apikey: serviceKey,
      Authorization: "Bearer " + serviceKey,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=representation"
    },
    body: JSON.stringify(rows)
  });
  const body = await write.text();
  if (!write.ok) throw new Error("Supabase import failed (" + write.status + "): " + body);
  console.log("Imported or updated " + rows.length + " UNVERIFIED, UNPUBLISHED facilities.");
  console.log("They will not appear on the public map until an administrator reviews and publishes them.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
