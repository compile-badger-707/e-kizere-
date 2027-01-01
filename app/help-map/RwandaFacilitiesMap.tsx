"use client";
import { useLanguage } from "../components/Language";

import { useEffect, useMemo, useRef, useState } from "react";

type Facility = {
  id: string;
  name: string;
  type: string;
  district: string;
  province: string;
  sector?: string;
  cell?: string;
  address?: string;
  phone?: string;
  website?: string;
  services?: string[];
  description?: string;
  description_rw?: string;
  description_en?: string;
  description_fr?: string;
  latitude: number;
  longitude: number;
  category: string;
  mentalHealthStatus?: string;
  source: string;
  sourceUrl?: string;
  sourceVerifiedAt?: string | null;
  curated?: boolean;
};

type LeafletMap = {
  setView(center: [number, number], zoom: number): LeafletMap;
  flyTo(center: [number, number], zoom: number, options?: { duration?: number }): LeafletMap;
  invalidateSize(options?: { pan?: boolean }): LeafletMap;
  remove(): void;
};
type LeafletLayer = { addTo(map: LeafletMap): LeafletLayer };
type LeafletLayerGroup = { addTo(map: LeafletMap): LeafletLayerGroup; clearLayers(): void };
type LeafletMarker = {
  on(event: string, handler: () => void): LeafletMarker;
  bindTooltip(content: string, options?: { direction?: string; offset?: [number, number] }): LeafletMarker;
  addTo(layer: LeafletLayerGroup): LeafletMarker;
  bindPopup(content: HTMLElement, options?: Record<string, unknown>): LeafletMarker;
  openPopup(): void;
};
type LeafletNamespace = {
  map(element: HTMLElement, options?: Record<string, unknown>): LeafletMap;
  tileLayer(url: string, options?: Record<string, unknown>): LeafletLayer;
  control: {
    layers(baseLayers: Record<string, LeafletLayer>, overlays?: undefined, options?: Record<string, unknown>): { addTo(map: LeafletMap): void };
    scale(options?: Record<string, unknown>): { addTo(map: LeafletMap): void };
  };
  layerGroup(): LeafletLayerGroup;
  circleMarker(center: [number, number], options?: Record<string, unknown>): LeafletMarker;
};
type FacilityApiResponse = { facilities?: Facility[]; warning?: string | null; error?: string };

declare global { interface Window { L?: LeafletNamespace; } }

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
  const mapInstance = useRef<LeafletMap | null>(null);
  const markersLayer = useRef<LeafletLayerGroup | null>(null);
  const markerRefs = useRef<Map<string, LeafletMarker>>(new Map());
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("Akarere kose");
  const [facilityKind, setFacilityKind] = useState("Byose");
  const [selected, setSelected] = useState<Facility | null>(null);
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  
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
    setLoading(true);
    setError("");
    fetch("/api/health-facilities", { cache: "no-store" })
      .then(async (response) => {
        let data: FacilityApiResponse;
        try {
          data = (await response.json()) as FacilityApiResponse;
        } catch {
          throw new Error("Seriveri ntiyagaruye amakuru asomeka. Ongera ugerageze nyuma.");
        }
        if (!response.ok) throw new Error(data.error || "Ntibyashobotse kubona amakuru.");
        return data;
      })
      .then((data) => {
        if (cancelled) return;
        setFacilities(Array.isArray(data.facilities) ? data.facilities : []);
        setWarning(typeof data.warning === "string" ? data.warning : "");
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Habaye ikibazo.");
      })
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
        attribution: "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community", maxZoom: 19,
      });
      const street = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri — Sources: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCAN, Esri Japan, METI, and the GIS User Community",
        maxZoom: 19,
        updateWhenIdle: true,
        updateWhenZooming: false,
        keepBuffer: 2,
      });
      // Start with aerial imagery so users get a real-world overview of Rwanda.
      satellite.addTo(map);
      L.control.layers(
        { "Satellite / Ifoto yo mu kirere / Vue satellite": satellite, "Street map / Ikarita isanzwe / Carte": street },
        undefined,
        { position: "topright", collapsed: false }
      ).addTo(map);
      L.control.scale({ metric: true, imperial: false, position: "bottomleft" }).addTo(map);
      mapInstance.current = map;
      markersLayer.current = L.layerGroup().addTo(map);
      window.setTimeout(() => map.invalidateSize({ pan: false }), 150);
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
        script.onerror = () => setError("Ikarita ntishoboye gufunguka. Reba internet wongere ugerageze.");
        document.body.appendChild(script);
      }
    }
    return () => {
      cancelled = true;
      mapInstance.current?.remove();
      mapInstance.current = null;
      markersLayer.current = null;
      markerRefs.current.clear();
    };
  }, []);

  const availableDistricts = useMemo(
    () => [...new Set([...districts, ...facilities.map((item) => item.district?.trim()).filter((value): value is string => Boolean(value))])]
      .sort((a, b) => a.localeCompare(b)),
    [facilities]
  );

  const filtered = useMemo(() => {
    const term = normalizeText(query);
    const selectedDistrict = normalizeText(district);
    return facilities.filter((item) => {
      const itemDistrict = normalizeText(item.district || "");
      const matchesDistrict = district === "Akarere kose" || itemDistrict === selectedDistrict ||
        itemDistrict.includes(selectedDistrict) || (itemDistrict.length > 2 && selectedDistrict.includes(itemDistrict));
      const category = normalizeText(item.category || item.type || "");
      const matchesKind = facilityKind === "Byose" ||
        (facilityKind === "Ibitaro by'Akarere" && category.includes("ibitaro by akarere")) ||
        (facilityKind === "Ibigo bifite serivisi za mental health" && category.includes("mental health")) ||
        (facilityKind === "Ibigo nderabuzima" && (category.includes("ikigo nderabuzima") || category.includes("health centre") || category.includes("health center")));
      const searchable = normalizeText([
        item.name, item.type, item.category, item.district, item.province,
        item.sector, item.cell, item.address, ...(item.services ?? []),
        item.description, item.description_rw, item.description_en, item.description_fr,
      ].join(" "));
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
      marker.on("click", () => {
        setSelected(item);
        setShowDetails(false);
      });
      marker.bindTooltip(item.name, { direction: "top", offset: [0, -8] });
      const popup = document.createElement("div");
      popup.className = "min-w-40";
      const popupTitle = document.createElement("strong");
      popupTitle.className = "block text-sm";
      popupTitle.textContent = item.name;
      const popupMeta = document.createElement("span");
      popupMeta.className = "mt-1 block text-xs text-slate-600";
      popupMeta.textContent = [item.district, item.category].filter(Boolean).join(" · ");
      popup.append(popupTitle, popupMeta);
      marker.bindPopup(popup, { closeButton: true, autoPan: true });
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
            placeholder={t("Andika izina ry'ibitaro cyangwa ikigo...", "Enter a hospital or facility name...", "Saisissez le nom d’un hôpital ou établissement...")} autoComplete="off"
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
            <option value={"Akarere kose"}>{t("Akarere kose","All districts","Tous les districts")}</option>{availableDistricts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-[#264653]">{t("Ubwoko bw’ikigo", "Facility type", "Type d’établissement")}
          <select value={facilityKind} onChange={(e) => { setFacilityKind(e.target.value); setSelected(null); }} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option value={"Byose"}>{t("Byose","All","Tout")}</option><option value={"Ibitaro by'Akarere"}>{t("Ibitaro by'Akarere","District hospitals","Hôpitaux de district")}</option><option value={"Ibigo bifite serivisi za mental health"}>{t("Ibigo bifite serivisi za mental health","Mental health services","Services de santé mentale")}</option><option value={"Ibigo nderabuzima"}>{t("Ibigo nderabuzima","Health centres","Centres de santé")}</option>
          </select>
        </label>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#D1F4F2]/55 px-4 py-3 text-sm">
        <p className="font-bold text-[#264653]" aria-live="polite">{loading ? t("Turimo gushaka ibigo...", "Loading facilities...", "Chargement des établissements...") : t(`${filtered.length} bigo byabonetse`, `${filtered.length} facilities found`, `${filtered.length} établissements trouvés`)}</p>
        <button type="button" onClick={resetMap} className="rounded-full border border-[#2A9D8F] px-4 py-2 font-bold text-[#264653] hover:bg-[#F5FFFE]">{t("Subiza ku ntangiriro","Reset map","Réinitialiser la carte")}</button>
      </div>
      {!loading && !error && facilities.length === 0 && (
        <p role="status" className="mt-3 rounded-xl border border-[#D1F4F2] bg-[#F5FFFE] p-4 text-sm leading-6 text-[#264653]">
          {t(
            "Nta kigo kirashyirwa ku ikarita. Ikarita yerekana gusa ibigo biri muri database byagenzuwe kandi byatangajwe; ibitaragenzurwa ntibiragaragara.",
            "No facilities are currently listed. The map only displays database records that have been verified and published; unverified records remain hidden.",
            "Aucun établissement n’est actuellement affiché. La carte ne montre que les établissements de la base de données vérifiés et publiés ; les fiches non vérifiées restent masquées."
          )}
        </p>
      )}
      {error && <div role="alert" className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">{error} <button type="button" onClick={() => window.location.reload()} className="ml-3 rounded-lg border border-amber-800 px-3 py-2 font-bold">{t("Ongera ugerageze","Try again","Réessayer")}</button></div>}
      {warning && !error && <p role="status" className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">{warning} {t("Amakuru aboneka aracyagaragara ku ikarita.","Available facility data is still shown on the map.","Les données disponibles restent visibles sur la carte.")}</p>}
      <div className="kizere-photo mt-4 overflow-hidden rounded-2xl border border-[#D1F4F2] bg-white shadow-xl shadow-[#264653]/10">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#264653] px-4 py-3 text-sm font-bold text-white">
          <span>{t("Ikarita y'ibigo bitanga ubufasha mu Rwanda","Support facilities in Rwanda","Établissements de soutien au Rwanda")}</span><span className="text-xs font-medium text-[#D1F4F2]">{t("Koresha + / − cyangwa zoom ukoresheje intoki","Use + / − or pinch to zoom","Utilisez + / − ou pincez pour zoomer")}</span>
        </div>
        <div ref={mapElement} className="h-[380px] w-full bg-[#EAF6F5] sm:h-[480px]" aria-label="Ikarita y'u Rwanda igaragaza ibigo by'ubufasha" />
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-gray-600">
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#E07A5F]" /> {t("Ibigo bifite serivisi za mental health", "Mental health services", "Services de santé mentale")}</span>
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
              <div><dt className="font-bold text-[#2A9D8F]">{t("Intara","Province","Province")}</dt><dd className="mt-1 text-[#264653]">{selected.province || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Umurenge","Sector","Secteur")}</dt><dd className="mt-1 text-[#264653]">{selected.sector || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Akagari","Cell","Cellule")}</dt><dd className="mt-1 text-[#264653]">{selected.cell || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Aderesi","Address","Adresse")}</dt><dd className="mt-1 text-[#264653]">{selected.address || "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">Coordinates</dt><dd className="mt-1 text-[#264653]">{selected.latitude.toFixed(5)}, {selected.longitude.toFixed(5)}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Serivisi","Services","Services")}</dt><dd className="mt-1 leading-6 text-gray-600">{selected.services?.length ? selected.services.join(" · ") : selected.mentalHealthStatus || t("Baza ikigo wemeze serivisi zihari.","Contact the facility to confirm services.","Contactez l'établissement pour confirmer les services.")}</dd></div>
              {selected.description_rw || selected.description_en || selected.description_fr || selected.description ? (
                <div className="sm:col-span-2"><dt className="font-bold text-[#2A9D8F]">{t("Ibisobanuro","About this facility","À propos de cet établissement")}</dt><dd className="mt-1 leading-6 text-gray-600">{lang === "en" ? selected.description_en || selected.description : lang === "fr" ? selected.description_fr || selected.description : selected.description_rw || selected.description}</dd></div>
              ) : null}
              <div><dt className="font-bold text-[#2A9D8F]">{t("Telefoni","Phone","Téléphone")}</dt><dd className="mt-1 text-[#264653]">{selected.phone ? <a className="font-semibold underline" href={`tel:${selected.phone}`}>{selected.phone}</a> : "—"}</dd></div>
              <div><dt className="font-bold text-[#2A9D8F]">{t("Urubuga","Website","Site web")}</dt><dd className="mt-1 text-[#264653]">{selected.website ? <a className="font-semibold underline" href={selected.website} target="_blank" rel="noopener noreferrer">{t("Sura urubuga","Visit website","Visiter le site")} ↗</a> : "—"}</dd></div>
              <div className="sm:col-span-2"><dt className="font-bold text-[#2A9D8F]">{t("Inkomoko y'amakuru","Information source","Source des informations")}</dt><dd className="mt-1 text-gray-600">{selected.sourceUrl ? <a className="underline" href={selected.sourceUrl} target="_blank" rel="noopener noreferrer">{selected.source} ↗</a> : selected.source}</dd></div>
              <p className="sm:col-span-2 text-xs leading-5 text-gray-500">{t("Amakuru y'ikigo ashobora guhinduka. Hamagara mbere yo kujyayo wemeze serivisi zihari. Kugaragara ku ikarita ntibihamya ko E-Kizere gifitanye ubufatanye n'ikigo.","Facility information may change. Contact the facility before visiting to confirm available services. Being listed does not imply a partnership with E-Kizere.","Les informations peuvent changer. Contactez l'établissement avant votre visite pour confirmer les services. Sa présence sur la carte ne signifie pas un partenariat avec E-Kizere.")}</p>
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
      <p className="mt-4 text-xs leading-5 text-gray-500">{t("Amakuru agaragara hano ava muri database ya E-Kizere. Hagaragara gusa ibigo byagenzuwe kandi byatangajwe. Hamagara ikigo wemeze ko serivisi zikiboneka mbere yo kugisura.", "Information shown here comes from the E-Kizere database. Only verified and published facilities are displayed. Contact a facility to confirm services before visiting.", "Les informations affichées proviennent de la base de données E-Kizere. Seuls les établissements vérifiés et publiés sont affichés. Contactez l’établissement pour confirmer les services avant de vous déplacer.")}</p>
    </div>
  );
}
