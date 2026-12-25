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
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Ntibyashobotse kubona amakuru.");
        return data;
      })
      .then((data) => { if (!cancelled) setFacilities(data.facilities ?? []); })
      .catch((err) => { if (!cancelled) setError(err instanceof Error ? err.message : "Habaye ikibazo."); })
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
      street.addTo(map);
      L.control.layers({ "Ikarita isanzwe": street, "Ifoto yo mu kirere": satellite }, undefined, { position: "topright" }).addTo(map);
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
        script.onerror = () => setError("Ikarita ntishoboye gufunguka. Reba internet wongere ugerageze.");
        document.body.appendChild(script);
      }
    }
    return () => { cancelled = true; };
  }, []);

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
      const searchable = normalizeText([item.name, item.type, item.category, item.district, item.province, item.sector, item.cell].join(" "));
      return matchesDistrict && matchesKind && (!term || searchable.includes(term));
    });
  }, [facilities, query, district, facilityKind]);

  const suggestions = useMemo(() => query.trim() ? filtered.slice(0, 7) : [], [filtered, query]);

  function focusFacility(item: Facility) {
    setSelected(item);
    setQuery(item.name);
    mapInstance.current?.flyTo([item.latitude, item.longitude], 17, { duration: 1.1 });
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
            placeholder="Andika izina ry'ibitaro cyangwa ikigo..." autoComplete="off"
            className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3 font-normal outline-none focus:border-[#2A9D8F] focus:ring-2 focus:ring-[#74D3CE]/30" />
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
        <label className="text-sm font-bold text-[#264653]">Akarere
          <select value={district} onChange={(e) => { setDistrict(e.target.value); setSelected(null); }} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option value={"Akarere kose"}>{t("Akarere kose","All districts","Tous les districts")}</option>{districts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-[#264653]">Ubwoko bw’ikigo
          <select value={facilityKind} onChange={(e) => { setFacilityKind(e.target.value); setSelected(null); }} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option value={"Byose"}>{t("Byose","All","Tout")}</option><option value={"Ibitaro by'Akarere"}>{t("Ibitaro by'Akarere","District hospitals","Hôpitaux de district")}</option><option value={"Ibigo bifite serivisi za mental health"}>{t("Ibigo bifite serivisi za mental health","Mental health services","Services de santé mentale")}</option><option value={"Ibigo nderabuzima"}>{t("Ibigo nderabuzima","Health centres","Centres de santé")}</option>
          </select>
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-bold text-[#264653]" aria-live="polite">{loading ? "Turimo gushaka ibigo..." : filtered.length + " bigo byabonetse"}</p>
        <button type="button" onClick={resetMap} className="rounded-full border border-[#2A9D8F] px-4 py-2 font-bold text-[#264653] hover:bg-[#F5FFFE]">{t("Subiza ku ntangiriro","Reset map","Réinitialiser la carte")}</button>
      </div>
      {error && <p role="alert" className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">{error}</p>}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#D1F4F2]">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#264653] px-4 py-3 text-sm font-bold text-white">
          <span>{t("Ikarita y'ibigo bitanga ubufasha mu Rwanda","Support facilities in Rwanda","Établissements de soutien au Rwanda")}</span><span className="text-xs font-medium text-[#D1F4F2]">{t("Koresha + / − cyangwa zoom ukoresheje intoki","Use + / − or pinch to zoom","Utilisez + / − ou pincez pour zoomer")}</span>
        </div>
        <div ref={mapElement} className="h-[460px] w-full bg-[#EAF6F5] sm:h-[620px]" aria-label="Ikarita y'u Rwanda igaragaza ibigo by'ubufasha" />
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-gray-600">
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#E07A5F]" /> Ibigo bifite serivisi za mental health</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#2A9D8F]" /> Ibitaro by’Akarere</span>
        <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#74D3CE]" /> Ibigo nderabuzima n'ibindi</span>
      </div>

      {selected && (
        <section ref={selectedPanel} id="amakuru-yikigo" aria-live="polite" className="mt-5 scroll-mt-24 overflow-hidden rounded-2xl border-2 border-[#74D3CE] bg-white shadow-lg">
          <div className="flex flex-wrap items-start justify-between gap-3 bg-[#264653] p-5 text-white">
            <div><p className="text-xs font-bold uppercase tracking-widest text-[#74D3CE]">{t("Amakuru y'ikigo wahisemo","Selected facility","Établissement sélectionné")}</p><h3 className="mt-1 text-xl font-black sm:text-2xl">{selected.name}</h3><p className="mt-1 text-sm text-[#D1F4F2]">{selected.category}</p></div>
            <button type="button" onClick={() => setSelected(null)} aria-label="Funga amakuru y'ikigo" className="rounded-full border border-white/30 px-3 py-1.5 text-sm font-bold hover:bg-white/10">{t("Funga ✕","Close ✕","Fermer ✕")}</button>
          </div>
          <div className="grid gap-0 md:grid-cols-[1fr_1fr]">
            <div className="flex min-h-52 flex-col justify-center bg-[#EAF6F5] p-6">
              <div className="mb-4 flex min-h-36 flex-col items-center justify-center rounded-2xl border border-dashed border-[#74D3CE] bg-white px-5 py-6 text-center">
                <div className="flex h-28 w-full items-center justify-center rounded-xl bg-gradient-to-br from-[#D1F4F2] to-[#F5FFFE]" aria-hidden="true">
                  <svg viewBox="0 0 120 100" className="h-24 w-32" fill="none">
                    <path d="M18 82V37L60 14L102 37V82H18Z" fill="#D1F4F2" stroke="#264653" strokeWidth="3" strokeLinejoin="round"/>
                    <path d="M48 82V57H72V82M30 46H43V59H30ZM77 46H90V59H77Z" fill="white" stroke="#2A9D8F" strokeWidth="2"/>
                    <path d="M54 35H66M60 29V41" stroke="#2A9D8F" strokeWidth="4" strokeLinecap="round"/>
                    <path d="M12 83H108" stroke="#264653" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                </div>
                <p className="mt-3 text-sm font-extrabold text-[#264653]">{t("Ifoto y’iki kigo ntiraboneka","Facility photo unavailable","Photo indisponible")}</p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-gray-500">{t("Tuzayongeraho nitubona ifoto yemejwe n’ikigo cyangwa isoko ryizewe.","We will add a photo when verified.","Une photo sera ajoutée après vérification.")}</p>
              </div>
              <p className="text-sm font-extrabold text-[#264653]">{t("Aho ikigo giherereye","Facility location","Emplacement")}</p>
              <p className="mt-1 text-sm leading-6 text-gray-600">{t("Koresha ikarita iri hejuru kugira ngo urebe aho ikigo giherereye. Kanda kuri “Zoom hafi y’iki kigo” kugira ngo ukibone neza.","Use the map above or zoom in to see the location.","Utilisez la carte ou zoomez pour voir l’emplacement.")}</p>
            </div>
            <div className="p-5 sm:p-6">
              <dl className="grid gap-3 text-sm">
                <div><dt className="font-bold text-[#2A9D8F]">{t("Akarere","District","District")}</dt><dd className="mt-0.5 text-[#264653]">{selected.district || "Nta makuru ahari"}</dd></div>
                <div><dt className="font-bold text-[#2A9D8F]">{t("Umurenge","Sector","Secteur")}</dt><dd className="mt-0.5 text-[#264653]">{selected.sector || "Nta makuru ahari"}</dd></div>
                <div><dt className="font-bold text-[#2A9D8F]">{t("Akagari","Cell","Cellule")}</dt><dd className="mt-0.5 text-[#264653]">{selected.cell || "Nta makuru ahari"}</dd></div>
                <div><dt className="font-bold text-[#2A9D8F]">{t("Aho giherereye (coordinates)","Coordinates","Coordonnées")}</dt><dd className="mt-0.5 flex flex-wrap items-center gap-2 text-[#264653]"><span>{selected.latitude.toFixed(5)}, {selected.longitude.toFixed(5)}</span><button type="button" onClick={() => { navigator.clipboard.writeText(String(selected.latitude) + ", " + String(selected.longitude)).then(() => { setCoordinatesCopied(true); window.setTimeout(() => setCoordinatesCopied(false), 1800); }).catch(() => setCoordinatesCopied(false)); }} className="rounded-md border border-[#74D3CE] px-2 py-1 text-xs font-bold text-[#264653] hover:bg-[#D1F4F2]">{coordinatesCopied ? t("Byakoporowe","Copied","Copié") : t("Koporora coordinates","Copy coordinates","Copier les coordonnées")}</button></dd></div>
                <div><dt className="font-bold text-[#2A9D8F]">{t("Amakuru ajyanye na serivisi","Service information","Informations sur les services")}</dt><dd className="mt-0.5 leading-6 text-gray-600">{selected.mentalHealthStatus || "Hamagara ikigo wemeze serivisi zihari."}</dd></div>
              </dl>
              <p className="mt-4 rounded-lg bg-[#F5FFFE] p-3 text-xs leading-5 text-gray-600">{t("Nta nimero ya telefoni cyangwa ifoto yemejwe yabonetse muri registry y'ikarita. E-Kizere ntihimba ayo makuru; azongerwamo igihe azaba yemejwe n'ikigo.","No verified phone number or photo was available in the registry. We will add them when verified.","Aucun numéro ni photo vérifiés dans le registre. Ils seront ajoutés après vérification.")}</p>
              <button type="button" onClick={() => mapInstance.current?.flyTo([selected.latitude, selected.longitude], 18, { duration: 1 })}
                className="mt-4 w-full rounded-xl bg-[#2A9D8F] px-4 py-3 font-bold text-white transition hover:bg-[#264653]">{t("Zoom hafi y'iki kigo","Zoom to facility","Zoomer sur l’établissement")}</button>
            </div>
          </div>
        </section>
      )}

      <div className="mt-6 flex items-center justify-between gap-3"><h3 className="text-lg font-black text-[#264653]">{t("Ibigo biri ku ikarita","Facilities on the map","Établissements sur la carte")}</h3><span className="text-xs text-gray-500">{t("Hitamo ikigo urebe amakuru yacyo hano","Select a facility to see details","Sélectionnez un établissement pour voir les détails")}</span></div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {filtered.slice(0, 40).map((item) => (
          <article key={item.id} className="rounded-xl border border-[#D1F4F2] bg-white p-4 transition hover:border-[#2A9D8F] hover:shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wide text-[#2A9D8F]">{item.category}</span>
            <h4 className="mt-1 font-extrabold text-[#264653]">{item.name}</h4>
            <p className="mt-1 text-sm text-gray-600">{item.district}{item.sector ? " · " + item.sector : ""}{item.cell ? " · " + item.cell : ""}</p>
            <button type="button" onClick={() => focusFacility(item)} className="mt-3 rounded-lg bg-[#264653] px-4 py-2 text-sm font-bold text-white hover:bg-[#2A9D8F]">{t("Reba ikigo","View facility","Voir l’établissement")}</button>
          </article>
        ))}
      </div>
      {filtered.length > 40 && <p className="mt-3 text-center text-sm text-gray-500">Hano hagaragara 40 bya mbere; koresha gushakisha cyangwa guhitamo akarere kugira ngo ubone ibindi {filtered.length - 40}.</p>}
      {!loading && !filtered.length && <p className="mt-5 rounded-xl bg-[#F5FFFE] p-5 text-center text-sm text-gray-600">{t("Nta kigo cyabonetse. Gerageza guhindura ibyo washakishije.","No facilities found. Try changing your search.","Aucun établissement trouvé. Modifiez votre recherche.")}</p>}
      <p className="mt-4 text-xs leading-5 text-gray-500">Amakuru y'ibigo akomoka kuri Rwanda Health Facilities GIS / Ministry of Health. Registry itanga ahantu n'ibyiciro by'ibigo, ariko ntitanga buri gihe amafoto, nimero za telefoni cyangwa serivisi zose. Hamagara ikigo cyangwa ubuyobozi bw'ubuzima mbere yo kugisura.</p>
    </div>
  );
}
