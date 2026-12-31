"use client";
import { useLanguage } from "../components/Language";

import { useEffect, useMemo, useRef, useState } from "react";

type Facility = {
  id: string; name: string; type: string; district: string; province: string; sector?: string; cell?: string;
  latitude: number; longitude: number; category: string; mentalHealthStatus?: string; source: string;
};

declare global { interface Window { L?: any; } }

const districts = [
  "Bugesera","Burera","Gakenke","Gasabo","Gatsibo","Gicumbi","Gisagara","Huye","Kamonyi","Karongi",
  "Kayonza","Kicukiro","Kirehe","Muhanga","Musanze","Ngoma","Ngororero","Nyabihu","Nyagatare",
  "Nyamagabe","Nyamasheke","Nyanza","Nyarugenge","Nyaruguru","Rubavu","Ruhango","Rulindo","Rusizi","Rutsiro","Rwamagana"
];

function normalizeText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase()
    .replace(/\bdistrict\b/g, "").replace(/\bakarere ka\b/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}

export default function RwandaFacilitiesMap() {
  const { lang } = useLanguage();
  const t = (rw: string, en: string, fr: string) => lang === "en" ? en : lang === "fr" ? fr : rw;
  const mapElement = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markersLayer = useRef<any>(null);
  const streetLayer = useRef<any>(null);
  const satelliteLayer = useRef<any>(null);
  const layerControl = useRef<any>(null);
  const markerRefs = useRef<Map<string, any>>(new Map());
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("Akarere kose");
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
      const street = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri — Sources: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCAN, Esri Japan, METI, and the GIS User Community",
        maxZoom: 19,
        updateWhenIdle: true,
        updateWhenZooming: false,
        keepBuffer: 2,
      });
      streetLayer.current = street;
      satelliteLayer.current = satellite;
      street.addTo(map);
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
    return () => { cancelled = true; };
  }, []);


  useEffect(() => {
    if (!mapReady || !window.L || !mapInstance.current || !streetLayer.current || !satelliteLayer.current) return;
    layerControl.current?.remove();
    layerControl.current = window.L.control.layers({
      [t("Ikarita isanzwe", "Street map", "Carte routière")]: streetLayer.current,
      [t("Ifoto yo mu kirere", "Satellite imagery", "Vue satellite")]: satelliteLayer.current,
    }, undefined, { position: "topright" }).addTo(mapInstance.current);
  }, [lang, mapReady]);

  const filtered = useMemo(() => {
    const term = normalizeText(query);
    const selectedDistrict = normalizeText(district);
    return facilities.filter((item) => {
      const itemDistrict = normalizeText(item.district || "");
      const matchesDistrict = district === "Akarere kose" || itemDistrict === selectedDistrict ||
        itemDistrict.includes(selectedDistrict) || (itemDistrict.length > 2 && selectedDistrict.includes(itemDistrict));
      const category = normalizeText(item.category || item.type || "");
      const matchesKind = facilityKind === "Byose" ||
        (facilityKind === "district-hospitals" && category.includes("ibitaro by akarere")) ||
        (facilityKind === "mental-health" && category.includes("mental health")) ||
        (facilityKind === "health-centres" && (category.includes("ikigo nderabuzima") || category.includes("health centre") || category.includes("health center")));
      const searchable = normalizeText([item.name, item.type, item.category, item.district, item.province, item.sector, item.cell].join(" "));
      return matchesDistrict && matchesKind && (!term || searchable.includes(term));
    });
  }, [facilities, query, district, facilityKind]);

  const suggestions = useMemo(() => query.trim() ? filtered.slice(0, 7) : [], [filtered, query]);

  function focusFacility(item: Facility) {
    setSelected(item);
    setShowDetails(false);
    setQuery(item.name);
    mapInstance.current?.flyTo([item.latitude, item.longitude], 16, { duration: 1.1 });
    const marker = markerRefs.current.get(item.id);
    window.setTimeout(() => marker?.openPopup(), 900);
  }

  useEffect(() => {
    if (!markersLayer.current || !window.L) return;
    const layer = markersLayer.current;
    layer.clearLayers();
    markerRefs.current.clear();
    const L = window.L;
    filtered.forEach((item) => {
      const specialist = item.category === "Ikigo gitanga serivisi za mental health";
      const districtHospital = item.category === "Ibitaro by'Akarere";
      const isSelected = selected?.id === item.id;
      const marker = L.circleMarker([item.latitude, item.longitude], {
        radius: isSelected ? 13 : specialist ? 9 : districtHospital ? 7 : 5,
        color: isSelected ? "#E07A5F" : "#264653", weight: isSelected ? 4 : 1.5,
        fillColor: isSelected ? "#F4A261" : specialist ? "#E07A5F" : districtHospital ? "#2A9D8F" : "#74D3CE",
        fillOpacity: 0.96,
      });
      marker.on("click", () => setSelected(item));
      marker.bindTooltip(item.name, { direction: "top", offset: [0, -8] });
      marker.addTo(layer);
      markerRefs.current.set(item.id, marker);
    });
  }, [filtered, mapReady, selected?.id]);

  function resetMap() {
    setQuery("");
    setDistrict("Akarere kose");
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
            <option value={"Akarere kose"}>{t("Akarere kose","All districts","Tous les districts")}</option>{districts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-[#264653]">{t("Ubwoko bw’ikigo", "Facility type", "Type d’établissement")}
          <select value={facilityKind} onChange={(e) => { setFacilityKind(e.target.value); setSelected(null); }} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option value={"Byose"}>{t("Byose","All","Tout")}</option><option value="district-hospitals">{t("Ibitaro by'Akarere","District hospitals","Hôpitaux de district")}</option><option value="mental-health">{t("Ibigo bifite serivisi z'ubuzima bwo mu mutwe","Mental health services","Services de santé mentale")}</option><option value="health-centres">{t("Ibigo nderabuzima","Health centres","Centres de santé")}</option>
          </select>
        </label>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#D1F4F2]/55 px-4 py-3 text-sm">
        <p className="font-bold text-[#264653]" aria-live="polite">{loading ? t("Turimo gushaka ibigo...", "Loading facilities...", "Chargement des établissements...") : `${filtered.length} ${t("ibigo byabonetse", "facilities found", "établissements trouvés")}`}</p>
        <button type="button" onClick={resetMap} className="rounded-full border border-[#2A9D8F] px-4 py-2 font-bold text-[#264653] hover:bg-[#F5FFFE]">{t("Subiza ku ntangiriro","Reset map","Réinitialiser la carte")}</button>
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
              <p className="mt-1 text-sm text-gray-600">{selected.district || "—"} · {selected.category}</p>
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
              <div><dt className="font-bold text-[#2A9D8F]">{t("Aho giherereye", "Coordinates", "Coordonnées")}</dt><dd className="mt-1 text-[#264653]">{selected.latitude.toFixed(5)}, {selected.longitude.toFixed(5)}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Serivisi","Services","Services")}</dt><dd className="mt-1 leading-6 text-gray-600">{t("Iyi registry yerekana aho ikigo giherereye n'icyiciro cyacyo gusa. Ntihamya ko serivisi za mental health zihari. Baza ikigo cyangwa ubuyobozi bw'ubuzima wemeze serivisi zitangwa mbere yo kugisura.", "This registry only shows a facility's location and category. It does not confirm that mental health services are available. Contact the facility or health authority before visiting.", "Ce registre indique uniquement l’emplacement et la catégorie de l’établissement. Il ne confirme pas la disponibilité de services de santé mentale. Contactez l’établissement ou les autorités sanitaires avant votre visite.")}</dd></div>
              <p className="sm:col-span-2 text-xs leading-5 text-gray-500">{t("Ifoto y'iki kigo ntiri mu makuru yemejwe dufite. Ntabwo dushyiraho ifoto itizewe.","A verified facility photo is not available in our source data. We do not display unverified images.","Aucune photo vérifiée n'est disponible dans nos données.")}</p>
            </dl>
          )}
        </section>
      )}
      {(query.trim() || district !== "Akarere kose" || facilityKind !== "Byose") && (
        <div className="mt-4 rounded-xl border border-[#D1F4F2] bg-white p-3">
          <p className="mb-2 text-xs font-bold text-gray-500">{t("Ibyabonetse","Results","Résultats")} · {filtered.length}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {filtered.slice(0, 6).map((item) => (
              <button key={item.id} type="button" onClick={() => focusFacility(item)} className="rounded-lg border border-[#D1F4F2] p-3 text-left hover:bg-[#F5FFFE]">
                <span className="block text-sm font-bold text-[#264653]">{item.name}</span>
                <span className="mt-1 block text-xs text-gray-500">{item.district} · {item.category}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {!loading && !error && !filtered.length && (query.trim() || district !== "Akarere kose" || facilityKind !== "Byose") && (
        <p className="mt-4 rounded-xl bg-[#F5FFFE] p-4 text-center text-sm text-gray-600">{t("Nta kigo gihuye n'ibyo wahisemo. Gerageza izina cyangwa uhitemo akarere kose.","No matching facility. Try another name or select all districts.","Aucun établissement correspondant. Essayez un autre nom ou sélectionnez tous les districts.")}</p>
      )}
      <p className="mt-4 text-xs leading-5 text-gray-500">{t("Amakuru y'ibigo akomoka kuri Rwanda Health Facilities GIS / Ministry of Health. Registry itanga ahantu n'ibyiciro by'ibigo, ariko ntitanga buri gihe amafoto, nimero za telefoni cyangwa serivisi zose. Hamagara ikigo cyangwa ubuyobozi bw'ubuzima mbere yo kugisura.", "Facility information comes from Rwanda Health Facilities GIS / Ministry of Health. The registry provides locations and facility categories, but may not include photos, phone numbers or every service. Contact the facility or local health authority before visiting.", "Les informations proviennent de Rwanda Health Facilities GIS / Ministry of Health. Le registre fournit les emplacements et les catégories des établissements, mais pas toujours les photos, numéros de téléphone ou tous les services. Contactez l’établissement ou les autorités sanitaires locales avant votre visite.")}</p>
    </div>
  );
}
