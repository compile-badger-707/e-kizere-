"use client";
import { useLanguage } from "../components/Language";

import { useEffect, useMemo, useRef, useState } from "react";

type Facility = {
  id: string; name: string; type: string; district: string; province: string; sector?: string; cell?: string;
  address?: string; phone?: string; website?: string; ownership?: string; services?: string[];
  description?: string; description_rw?: string; description_en?: string; description_fr?: string;
  latitude: number; longitude: number; category: string; source: string; sourceUrl?: string; sourceVerifiedAt?: string;
};

declare global { interface Window { L?: any; } }

const districts = [
  "Bugesera", "Burera", "Gakenke", "Gasabo", "Gatsibo", "Gicumbi",
  "Gisagara", "Huye", "Kamonyi", "Karongi", "Kayonza", "Kicukiro",
  "Kirehe", "Muhanga", "Musanze", "Ngoma", "Ngororero", "Nyabihu",
  "Nyagatare", "Nyamagabe", "Nyamasheke", "Nyanza", "Nyarugenge",
  "Nyaruguru", "Rubavu", "Ruhango", "Rulindo", "Rusizi", "Rutsiro",
  "Rwamagana",
];

function normalizeText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase()
    .replace(/\bdistrict\b/g, "").replace(/\bakarere\b/g, "").replace(/\bof\b/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

function facilityDescription(item: Facility, lang: string) {
  const localized = lang === "en" ? item.description_en : lang === "fr" ? item.description_fr : item.description_rw;
  if (localized?.trim()) return localized.trim();
  if (item.description?.trim()) return item.description.trim();
  const category = normalizeText(item.category || item.type || "");
  if (category.includes("mental health")) {
    return lang === "en" ? "Mental health support facility. Contact the facility to confirm available services."
      : lang === "fr" ? "Établissement de soutien en santé mentale. Contactez-le pour confirmer les services disponibles."
      : "Ikigo gitanga ubufasha bujyanye n'ubuzima bwo mu mutwe. Hamagara wemeze serivisi zihari.";
  }
  if (category.includes("hospital") || category.includes("ibitaro")) {
    return lang === "en" ? "Hospital serving this area. Contact the hospital to confirm departments and opening hours."
      : lang === "fr" ? "Hôpital desservant cette zone. Contactez-le pour confirmer les services et les horaires."
      : "Ibitaro bitanga ubuvuzi muri aka karere. Hamagara wemeze serivisi n'amasaha.";
  }
  return lang === "en" ? "Registered health facility in this area. Contact the facility to confirm available services."
    : lang === "fr" ? "Établissement de santé enregistré dans cette zone. Contactez-le pour confirmer les services disponibles."
    : "Ikigo cy'ubuzima kiri muri aka karere. Hamagara wemeze serivisi zitangwa.";
}

export default function RwandaFacilitiesMap() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const mapElement = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markersLayer = useRef<any>(null);
  const markerRefs = useRef<Map<string, any>>(new Map());
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("");
  const [facilityKind, setFacilityKind] = useState("Byose");
  const [selected, setSelected] = useState<Facility | null>(null);
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [error, setError] = useState("");
  const [coordinatesCopied, setCoordinatesCopied] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const selectedPanel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!selected) return;
    const timer = window.setTimeout(() => {
      selectedPanel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [selected?.id]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/health-facilities")
      .then(async (response) => {
        const responseText = await response.text();
        let data: any;
        try {
          data = JSON.parse(responseText);
        } catch {
          throw new Error("Seriveri ntiyagaruye amakuru asomeka. Ongera ugerageze nyuma.");
        }
        if (!response.ok) throw new Error(data.error || "facility-data-unavailable");
        return data;
      })
      .then((data) => { if (!cancelled) setFacilities(data.facilities ?? []); })
      .catch(() => { if (!cancelled) setError("facility-data-unavailable"); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!mapElement.current) return;
    let cancelled = false;
    const addCss = () => {
      if (document.querySelector('link[data-leaflet="true"]')) return;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      link.dataset.leaflet = "true";
      document.head.appendChild(link);
    };
    const init = () => {
      if (cancelled || !window.L || !mapElement.current || mapInstance.current) return;
      const L = window.L;
      const map = L.map(mapElement.current, { scrollWheelZoom: true, zoomControl: true, preferCanvas: true }).setView([-1.94, 29.87], 8);
      const satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics", maxZoom: 19,
      });
      satellite.addTo(map);
      L.control.scale({ metric: true, imperial: false, position: "bottomleft" }).addTo(map);
      mapInstance.current = map;
      markersLayer.current = L.layerGroup().addTo(map);
      setMapReady(true);
    };
    addCss();
    if (window.L) init();
    else {
      const existing = document.querySelector<HTMLScriptElement>('script[data-leaflet="true"]');
      if (existing) existing.addEventListener("load", init, { once: true });
      else {
        const script = document.createElement("script");
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.async = true;
        script.dataset.leaflet = "true";
        script.onload = init;
        script.onerror = () => setError("map-load-failed");
        document.body.appendChild(script);
      }
    }
    return () => {
      cancelled = true;
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
        markersLayer.current = null;
        markerRefs.current.clear();
      }
    };
  }, []);


  const filtered = useMemo(() => {
    const term = normalizeText(query);
    const selectedDistrict = normalizeText(district);
    return facilities.filter((item) => {
      const itemDistrict = normalizeText(item.district || "");
      const matchesDistrict = !district || itemDistrict === selectedDistrict ||
        itemDistrict.includes(selectedDistrict) || (itemDistrict.length > 2 && selectedDistrict.includes(itemDistrict));
      const category = normalizeText(item.category || item.type || "");
      const facilityTerms = normalizeText([item.name, item.category, item.type, ...(item.services || [])].join(" "));
      const matchesKind = facilityKind === "Byose" ||
        (facilityKind === "district-hospitals" && (category.includes("district hospital") || category.includes("ibitaro by akarere"))) ||
        (facilityKind === "mental-health" && (facilityTerms.includes("mental health") || facilityTerms.includes("psychiatric") || facilityTerms.includes("neuropsychiatric"))) ||
        (facilityKind === "health-centres" && (category.includes("ikigo nderabuzima") || category.includes("health centre") || category.includes("health center")));
      const searchable = normalizeText([item.name, item.type, item.category, item.district, item.province, item.sector, item.cell, ...(item.services || [])].join(" "));
      return matchesDistrict && matchesKind && (!term || searchable.includes(term));
    });
  }, [facilities, query, district, facilityKind]);

  useEffect(() => {
    if (!mapReady || !district || !mapInstance.current || !window.L) return;
    const selectedDistrict = normalizeText(district);
    const districtFacilities = facilities.filter((item) => {
      const itemDistrict = normalizeText(item.district || "");
      return itemDistrict === selectedDistrict ||
        itemDistrict.includes(selectedDistrict) ||
        (itemDistrict.length > 2 && selectedDistrict.includes(itemDistrict));
    });
    if (districtFacilities.length === 0) return;
    const bounds = window.L.latLngBounds(
      districtFacilities.map((item) => [item.latitude, item.longitude])
    );
    if (bounds.isValid()) {
      mapInstance.current.flyToBounds(bounds, {
        padding: [36, 36],
        duration: 1,
        maxZoom: 12,
      });
    }
  }, [district, facilities, mapReady]);

  const suggestions = useMemo(() => query.trim() ? filtered.slice(0, 7) : [], [filtered, query]);

  function focusFacility(item: Facility) {
    setSelected(item);
    setShowDetails(false);
    setQuery(item.name);
    mapInstance.current?.flyTo([item.latitude, item.longitude], 16, { duration: 1.1 });
    const marker = markerRefs.current.get(item.id);
    window.setTimeout(() => marker?.openTooltip(), 900);
  }

  useEffect(() => {
    if (!markersLayer.current || !window.L) return;
    const layer = markersLayer.current;
    layer.clearLayers();
    markerRefs.current.clear();
    const L = window.L;
    filtered.forEach((item) => {
      const category = normalizeText(item.category || item.type || "");
      const facilityTerms = normalizeText([item.name, item.category, item.type, ...(item.services || [])].join(" "));
      const specialist = facilityTerms.includes("mental health") || facilityTerms.includes("psychiatric") || facilityTerms.includes("neuropsychiatric");
      const districtHospital = category.includes("district hospital") || category.includes("ibitaro by akarere");
      const isSelected = selected?.id === item.id;
      const marker = L.circleMarker([item.latitude, item.longitude], {
        radius: isSelected ? 13 : specialist ? 9 : districtHospital ? 7 : 5,
        color: isSelected ? "#E07A5F" : "#264653", weight: isSelected ? 4 : 1.5,
        fillColor: isSelected ? "#F4A261" : specialist ? "#E07A5F" : districtHospital ? "#2A9D8F" : "#74D3CE",
        fillOpacity: 0.96,
      });
      marker.on("click", () => setSelected(item));
      marker.bindTooltip(item.name, {
        direction: "top",
        offset: [0, -8],
        permanent: Boolean(district),
        opacity: 0.95,
      });
      marker.addTo(layer);
      markerRefs.current.set(item.id, marker);
    });
  }, [filtered, mapReady, selected?.id]);

  function resetMap() {
    setQuery("");
    setDistrict("");
    setFacilityKind("Byose");
    setSelected(null);
    mapInstance.current?.flyTo([-1.94, 29.87], 8, { duration: 0.8 });
  }

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative text-sm font-bold text-[#264653]">
          <label htmlFor="facility-search">{t("Shakisha ikigo","Search facilities","Rechercher un établissement")}</label>
          <input id="facility-search" value={query} onChange={(e) => { setQuery(e.target.value); setSelected(null); }}
            onKeyDown={(e) => { if (e.key === "Enter" && suggestions[0]) focusFacility(suggestions[0]); }}
            placeholder={t("Andika izina ry'ibitaro cyangwa ikigo...", "Enter a hospital or facility name...", "Saisissez le nom d’un hôpital ou d’un établissement...")} autoComplete="off"
            className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3 font-normal text-[#264653] shadow-sm outline-none transition placeholder:text-[#91A8AA] focus:border-[#2A9D8F] focus:ring-4 focus:ring-[#74D3CE]/15" />
          {suggestions.length > 0 && (
            <div className="absolute left-0 right-0 z-[1000] mt-1 max-h-64 overflow-y-auto rounded-xl border border-[#D1F4F2] bg-white p-1 shadow-xl">
              {suggestions.map((item) => <button key={item.id} type="button" onClick={() => focusFacility(item)}
                className="block w-full rounded-lg px-3 py-2.5 text-left hover:bg-[#F5FFFE]">
                <span className="block font-bold text-[#264653]">{item.name}</span>
                <span className="mt-0.5 block text-xs font-normal text-gray-500">{item.district} · {item.category}</span>
              </button>)}
            </div>
          )}
        </div>
        <label className="text-sm font-bold text-[#264653]">{t("Akarere", "District", "District")}
          <select value={district} onChange={(e) => { setDistrict(e.target.value); setSelected(null); }} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3 text-[#264653] shadow-sm outline-none transition focus:border-[#2A9D8F] focus:ring-4 focus:ring-[#74D3CE]/15">
            <option value="">{t("U Rwanda rwose","All Rwanda","Tout le Rwanda")}</option>{districts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-[#264653]">{t("Ubwoko bw’ikigo", "Facility type", "Type d’établissement")}
          <select value={facilityKind} onChange={(e) => { setFacilityKind(e.target.value); setSelected(null); }} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option value={"Byose"}>{t("Byose","All","Tout")}</option><option value="district-hospitals">{t("Ibitaro by'Akarere","District hospitals","Hôpitaux de district")}</option><option value="mental-health">{t("Ibigo bifite serivisi z'ubuzima bwo mu mutwe","Mental health services","Services de santé mentale")}</option><option value="health-centres">{t("Ibigo nderabuzima","Health centres","Centres de santé")}</option>
          </select>
        </label>
      </div>
      <div className="mt-5 flex justify-end">
        <button type="button" onClick={resetMap} className="rounded-full border border-[#2A9D8F] px-4 py-2 text-sm font-bold text-[#264653] hover:bg-[#F5FFFE]">{t("Subiza ku ntangiriro","Reset map","Réinitialiser la carte")}</button>
      </div>
      {error && <p role="alert" className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">{error === "map-load-failed" ? t("Ikarita ntishoboye gufunguka. Reba internet wongere ugerageze.", "The map could not load. Check your internet connection and try again.", "La carte n’a pas pu se charger. Vérifiez votre connexion internet et réessayez.") : t("Amakuru y'ibigo ntabonetse muri aka kanya. Ongera ugerageze nyuma.", "Facility data is temporarily unavailable. Please try again later.", "Les données des établissements sont temporairement indisponibles. Veuillez réessayer plus tard.")}</p>}
      <div className="mt-4 overflow-hidden border border-[#D1F4F2] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#264653] px-4 py-3 text-sm font-bold text-white">
          <span>{t("Ikarita y'ibigo bitanga ubufasha mu Rwanda","Support facilities in Rwanda","Établissements de soutien au Rwanda")}</span><span className="text-xs font-medium text-[#D1F4F2]">{t("Koresha + / − cyangwa zoom ukoresheje intoki","Use + / − or pinch to zoom","Utilisez + / − ou pincez pour zoomer")}</span>
        </div>
        <div ref={mapElement} className="h-[380px] w-full bg-[#EAF6F5] sm:h-[480px]" aria-label={t("Ikarita y'u Rwanda igaragaza ibigo by'ubufasha", "Map of support facilities in Rwanda", "Carte des établissements de soutien au Rwanda")} />
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-gray-600">
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#E07A5F]" /> {t("Ibigo bifite serivisi z'ubuzima bwo mu mutwe", "Facilities with mental health services", "Établissements offrant des services de santé mentale")}</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#2A9D8F]" /> {t("Ibitaro by’Akarere", "District hospitals", "Hôpitaux de district")}</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#74D3CE]" /> {t("Ibigo nderabuzima n'ibindi", "Health centres and other facilities", "Centres de santé et autres établissements")}</span>
      </div>

      {selected && (
        <section ref={selectedPanel} id="amakuru-yikigo" aria-live="polite" className="mt-4 rounded-2xl border border-[#74D3CE] bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2A9D8F]">{t("Ikigo wahisemo","Selected facility","Établissement sélectionné")}</p>
              <h3 className="mt-1 text-lg font-black text-[#264653]">{selected.name}</h3>
              <p className="mt-1 text-sm text-gray-600">{[selected.sector, selected.district, selected.category].filter(Boolean).join(" · ")}</p>
            </div>
            <button type="button" onClick={() => { setSelected(null); setShowDetails(false); }} className="shrink-0 rounded-full border border-[#D1F4F2] px-3 py-1.5 text-sm font-bold">{t("Funga ✕","Close ✕","Fermer ✕")}</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => mapInstance.current?.flyTo([selected.latitude, selected.longitude], 18, { duration: 1 })} className="rounded-lg bg-[#2A9D8F] px-4 py-2 text-sm font-bold text-white">{t("Kigaragaze ku ikarita","Show on map","Voir sur la carte")}</button>
            <button type="button" onClick={() => setShowDetails((value) => !value)} className="rounded-lg border border-[#74D3CE] px-4 py-2 text-sm font-bold text-[#264653]">{showDetails ? t("Hisha ibisobanuro","Hide details","Masquer les détails") : t("Andi makuru","More details","Plus de détails")}</button>
          </div>
          {showDetails && (
            <dl className="mt-4 grid gap-3 border-t border-[#D1F4F2] pt-4 text-sm sm:grid-cols-2">
              <div><dt className="font-bold text-[#2A9D8F]">{t("Umurenge","Sector","Secteur")}</dt><dd className="mt-1 text-[#264653]">{selected.sector || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Akagari","Cell","Cellule")}</dt><dd className="mt-1 text-[#264653]">{selected.cell || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Aderesi","Address","Adresse")}</dt><dd className="mt-1 text-[#264653]">{selected.address || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Telefone","Phone","Téléphone")}</dt><dd className="mt-1 text-[#264653]">{selected.phone || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Aho giherereye", "Coordinates", "Coordonnées")}</dt><dd className="mt-1 text-[#264653]">{selected.latitude.toFixed(5)}, {selected.longitude.toFixed(5)}</dd></div>

            </dl>
          )}
        </section>
      )}
      {(query.trim() || district || facilityKind !== "Byose") && (
        <section className="mt-6" aria-live="polite">
          <h3 className="mb-4 text-xl font-black text-[#264653]">
            {district ? t("Ibigo byo mu karere ka ", "Facilities in ", "Établissements dans le district de ") + district : t("Ibigo by'ubuzima", "Health facilities", "Établissements de santé")}
          </h3>
          {loading ? <p className="text-sm text-[#45656B]">{t("Turimo kuzana amakuru...", "Loading facilities...", "Chargement des établissements...")}</p> : filtered.length === 0 ? (
            <p className="border border-[#D1F4F2] bg-[#F5FFFE] p-5 text-sm leading-6 text-[#45656B]">{facilities.length === 0 ? t("Nta bigo birashyirwa ku ikarita. Turimo gutegura urutonde rw’ibigo rwemejwe n’amakuru y’aho biherereye.", "No facilities have been added to the map yet. The verified facility list and locations are being prepared.", "Aucun établissement n’a encore été ajouté à la carte. La liste vérifiée et les emplacements sont en préparation.") : t("Nta kigo gihuye n'ibyo washakishije. Gerageza guhindura izina, akarere cyangwa ubwoko bw'ikigo.", "No facilities match your search. Try a different name, district or facility type.", "Aucun établissement ne correspond à votre recherche. Essayez un autre nom, district ou type.")}</p>
          ) : (
            <div className="grid max-h-[720px] gap-4 overflow-y-auto pr-1 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((item) => (
                <article key={item.id} className="overflow-hidden border border-[#D1F4F2] bg-white">
                  <div className="p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#2A9D8F]">{item.category}</p>
                    <h4 className="mt-1 text-lg font-black text-[#264653]">{item.name}</h4>
                    <p className="mt-1 text-xs text-[#60777D]">{[item.sector, item.district, item.province].filter(Boolean).join(" · ")}</p>
                    <p className="mt-3 text-sm leading-6 text-[#45656B]">{facilityDescription(item, lang)}</p>
                    {item.services?.length ? <p className="mt-2 text-xs leading-5 text-[#45656B]"><strong>{t("Serivisi zemejwe:", "Confirmed services:", "Services confirmés :")}</strong> {item.services.join(", ")}</p> : null}
                    {item.phone ? <a href={`tel:${item.phone}`} className="mt-3 inline-block text-sm font-bold text-[#2A9D8F] underline">{t("Hamagara", "Call", "Appeler")} {item.phone}</a> : null}
                    {item.website ? <a href={item.website} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm font-bold text-[#2A9D8F] underline">{t("Urubuga rw'ikigo", "Facility website", "Site de l’établissement")} ↗</a> : null}
                    <button type="button" onClick={() => focusFacility(item)} className="mt-4 border border-[#2A9D8F] px-4 py-2 text-sm font-bold text-[#264653] hover:bg-[#D1F4F2]">
                      {t("Reba aho giherereye", "View location", "Voir l’emplacement")}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

    </div>
  );
}
