/** One-time official hospital import for E-Kizere Help Map. Dry-run by default; pass --apply to write. */
import process from "node:process";
const MOH_URL = "https://www.moh.gov.rw/affiliates-teaching-hospitals/hospitals";
const NISR_URL = "https://gis-server.statistics.gov.rw/server/rest/services/Hosted/Health_Establishments_hospital/FeatureServer/14";
const QUERY = NISR_URL + "/query?where=1%3D1&outFields=objectid_1,hf_name,hf_type,province,district,sector,latitude,longitude&returnGeometry=false&outSR=4326&f=json";
// Names, type, district, sector and cell transcribed from the Rwanda Ministry of Health public hospital directory.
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
function norm(v) { return String(v || "").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim(); }
function env(name, fallback) { const v = process.env[name] || fallback; if (!v) throw new Error("Missing environment variable: " + name); return v.replace(/\\/$/,""); }
async function main() {
  const apply = process.argv.includes("--apply");
  const base = env("NEXT_PUBLIC_SUPABASE_URL", process.env.SUPABASE_URL);
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  console.log("Downloading NISR coordinates...");
  const response = await fetch(QUERY); if (!response.ok) throw new Error("NISR HTTP " + response.status);
  const payload = await response.json(); if (payload.error) throw new Error(JSON.stringify(payload.error));
  const index = new Map();
  for (const f of payload.features || []) { const a=f.attributes || {}; const k=[norm(a.hf_name),norm(a.district),norm(a.sector)].join("|"); if(a.hf_name && a.district && a.sector && Number.isFinite(Number(a.latitude)) && Number.isFinite(Number(a.longitude))) index.set(k,a); }
  const rows=[]; const skipped=[];
  for (const [name,type,district,sector,cell] of hospitals) {
    const a=index.get([norm(name),norm(district),norm(sector)].join("|"));
    if(!a) { skipped.push(name+" — "+district+" / "+sector); continue; }
    if (!a.objectid_1 && !a.objectid) { skipped.push(name+" — NISR record has no stable ID"); continue; }
    const lat=Number(a.latitude), lng=Number(a.longitude);
    if(lat < -2.9 || lat > -1.1 || lng < 28.7 || lng > 30.9) { skipped.push(name+" — coordinates outside Rwanda"); continue; }
    rows.push({name,description:type+" — "+district+" District, Rwanda.",district,province:a.province||"",sector,cell,latitude:lat,longitude:lng,facility_type:type,services:[],description_rw:"",description_en:"",description_fr:"",source_name:"Rwanda Ministry of Health public hospital directory + NISR Health Establishments GIS",source_url:MOH_URL+" | "+NISR_URL,source_verified_at:new Date().toISOString(),facility_code:"NISR-HOSP-"+String(a.objectid_1 || a.objectid),is_verified:true,is_published:true});
  }
  console.log("NISR records: "+(payload.features||[]).length+"; exact MOH matches: "+rows.length+"; skipped: "+skipped.length);
  for(const row of rows) console.log("MATCH "+row.name+" | "+row.district+" | "+row.latitude+", "+row.longitude);
  for(const item of skipped) console.log("SKIP "+item);
  if(!apply) { console.log("DRY RUN ONLY. Apply the migration, review these exact matches, then rerun with --apply."); return; }
  if(!rows.length) throw new Error("No exact source matches; no data written.");
  const write=await fetch(base+"/rest/v1/support_locations?on_conflict=facility_code",{method:"POST",headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates,return=representation"},body:JSON.stringify(rows)});
  const body=await write.text(); if(!write.ok) throw new Error("Supabase import failed ("+write.status+"): "+body);
  console.log("Imported or updated "+rows.length+" facilities.");
}
main().catch(e=>{console.error(e);process.exitCode=1;});