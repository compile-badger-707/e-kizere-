"use client";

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

function normalizeDistrict(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase()
    .replace(/\bdistrict\b/g, "").replace(/\bakarere ka\b/g, "").replace(/\s+/g, " ").trim();
}

export default function RwandaFacilitiesMap() {
  const mapElement = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markersLayer = useRef<any>(null);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("Akarere kose");
  const [facilityKind, setFacilityKind] = useState("Byose");
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [error, setError] = useState("");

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
      const map = L.map(mapElement.current, { scrollWheelZoom: false }).setView([-1.94, 29.87], 8);
      const satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri — Source: Esri, Maxar, Earthstar Geographics",
        maxZoom: 19,
      });
      const street = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      });
      satellite.addTo(map);
      L.control.layers({ "Ifoto yo mu kirere": satellite, "Ikarita isanzwe": street }, undefined, { position: "topright" }).addTo(map);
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
    const term = query.trim().toLocaleLowerCase();
    return facilities.filter((item) => {
      const matchesDistrict = district === "Akarere kose" || normalizeDistrict(item.district) === normalizeDistrict(district);
      const matchesKind = facilityKind === "Byose" || (facilityKind === "Ibitaro by'Akarere" && item.category === "Ibitaro by'Akarere") || (facilityKind === "Ibigo bifite serivisi za mental health" && item.category === "Ikigo gitanga serivisi za mental health") || (facilityKind === "Ibigo nderabuzima" && item.category === "Ikigo nderabuzima");
      const text = [item.name, item.type, item.district, item.province, item.sector, item.cell].join(" ").toLocaleLowerCase();
      return matchesDistrict && matchesKind && (!term || text.includes(term));
    });
  }, [facilities, query, district, facilityKind]);

  useEffect(() => {
    if (!markersLayer.current || !window.L) return;
    const layer = markersLayer.current;
    layer.clearLayers();
    const L = window.L;
    filtered.forEach((item) => {
      const specialist = item.category === "Ikigo gitanga serivisi za mental health";
      const districtHospital = item.category === "Ibitaro by'Akarere";
      const marker = L.circleMarker([item.latitude, item.longitude], {
        radius: specialist ? 9 : districtHospital ? 7 : 5,
        color: "#264653", weight: 1.5, fillColor: specialist ? "#E07A5F" : districtHospital ? "#2A9D8F" : "#74D3CE", fillOpacity: 0.92,
      });
      const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(item.name + ", " + item.district + ", Rwanda");
      marker.bindPopup("<strong>" + item.name.replace(/[&<>"']/g, "") + "</strong><br/>" +
        item.type.replace(/[&<>"']/g, "") + "<br/>" +
        item.district.replace(/[&<>"']/g, "") + ", Rwanda<br/><em>" + String(item.mentalHealthStatus || "").replace(/[&<>"']/g, "") + "</em><br/><a href='" + mapsUrl + "' target='_blank' rel='noopener noreferrer'>Fungura Google Maps ↗</a>");
      marker.addTo(layer);
    });
  }, [filtered, mapReady]);

  function focusFacility(item: Facility) {
    mapInstance.current?.setView([item.latitude, item.longitude], 15);
    if (window.L && markersLayer.current) {
      markersLayer.current.eachLayer((marker: any) => {
        const point = marker.getLatLng();
        if (Math.abs(point.lat - item.latitude) < 0.00001 && Math.abs(point.lng - item.longitude) < 0.00001) marker.openPopup();
      });
    }
  }

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-sm font-bold text-[#264653]">Shakisha ikigo
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Izina ry'ikigo..." className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3 font-normal outline-none focus:border-[#2A9D8F]" />
        </label>
        <label className="text-sm font-bold text-[#264653]">Akarere
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option>Akarere kose</option>{districts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-[#264653]">Ubwoko bw’ikigo
          <select value={facilityKind} onChange={(e) => setFacilityKind(e.target.value)} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option>Byose</option><option>Ibitaro by'Akarere</option><option>Ibigo bifite serivisi za mental health</option><option>Ibigo nderabuzima</option>
          </select>
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-bold text-[#264653]" aria-live="polite">{loading ? "Turimo gushaka ibigo..." : filtered.length + " bigo byabonetse"}</p>
        <button type="button" onClick={() => { setQuery(""); setDistrict("Akarere kose"); setFacilityKind("Byose"); mapInstance.current?.setView([-1.94, 29.87], 8); }} className="rounded-full border border-[#2A9D8F] px-4 py-2 font-bold text-[#264653]">Subiza ku ntangiriro</button>
      </div>
      {error && <p role="alert" className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">{error}</p>}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#D1F4F2]">
        <div className="bg-[#264653] px-4 py-3 text-sm font-bold text-white">Ikarita y’ibigo bitanga ubufasha bw’ubuzima bwo mu mutwe mu Rwanda</div>
        <div ref={mapElement} className="h-[420px] w-full bg-[#EAF6F5] sm:h-[560px]" aria-label="Ikarita y'u Rwanda igaragaza ibitaro bikuru n'ibitaro by'uturere" />
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-gray-600"><span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#E07A5F]" /> Ibigo bifite serivisi za mental health</span><span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#2A9D8F]" /> Ibitaro by’Akarere</span><span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-[#74D3CE]" /> Ibigo nderabuzima n’ibindi bitanga serivisi</span></div>
      <p className="mt-2 text-xs leading-5 text-gray-500">Kanda ku kadomo urebe amakuru y’ikigo n’icyerekezo. RBC yemeza ko ibitaro by’Akarere bisuzuma kandi bivura ibibazo bya mental health; ku bigo nderabuzima, hamagara wemeze serivisi zihari.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {filtered.slice(0, 40).map((item) => (
          <button key={item.id} type="button" onClick={() => focusFacility(item)} className="rounded-xl border border-[#D1F4F2] bg-white p-4 text-left transition hover:border-[#2A9D8F] hover:shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wide text-[#2A9D8F]">{item.category}</span>
            <span className="mt-1 block font-extrabold text-[#264653]">{item.name}</span>
            <span className="mt-1 block text-sm text-gray-600">{item.district}{item.sector ? " · " + item.sector : ""}{item.province ? " · " + item.province : ""}</span>
            {item.mentalHealthStatus && <span className="mt-2 block text-xs leading-5 text-gray-500">{item.mentalHealthStatus}</span>}
            <span className="mt-2 inline-flex flex-wrap gap-3 text-xs font-bold text-[#2A9D8F]"><span>Erekeza ku ikarita ↑</span><a onClick={(event) => event.stopPropagation()} href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(item.name + ", " + item.district + ", Rwanda")} target="_blank" rel="noopener noreferrer" className="underline">Open in Google Maps ↗</a></span>
          </button>
        ))}
      </div>
      {filtered.length > 40 && <p className="mt-3 text-center text-sm text-gray-500">Ibyo ubona hano ni 40 bya mbere; koresha gushakisha no guhitamo akarere kugira ngo ubone ibindi {filtered.length - 40}.</p>}
      {!loading && !filtered.length && <p className="mt-5 rounded-xl bg-[#F5FFFE] p-5 text-center text-sm text-gray-600">Nta kigo cyabonetse. Gerageza guhindura ibyo washakishije.</p>}
    </div>
  );
}
