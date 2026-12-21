"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Facility = {
  id: string; name: string; type: string; district: string; province: string;
  latitude: number; longitude: number; category: string; source: string;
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
  const [type, setType] = useState("Byose");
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
      const matchesType = type === "Byose" || item.type.toLocaleLowerCase().includes(type.toLocaleLowerCase()) || item.category.toLocaleLowerCase().includes(type.toLocaleLowerCase());
      const text = [item.name, item.type, item.district, item.province].join(" ").toLocaleLowerCase();
      return matchesDistrict && matchesType && (!term || text.includes(term));
    });
  }, [facilities, query, district, type]);

  useEffect(() => {
    if (!markersLayer.current || !window.L) return;
    const layer = markersLayer.current;
    layer.clearLayers();
    const L = window.L;
    filtered.forEach((item) => {
      const marker = L.circleMarker([item.latitude, item.longitude], {
        radius: item.type.toLocaleLowerCase().includes("hospital") || item.type.toLocaleLowerCase().includes("ibitaro") ? 6 : 4,
        color: "#264653", weight: 1, fillColor: "#2A9D8F", fillOpacity: 0.85,
      });
      marker.bindPopup("<strong>" + item.name.replace(/[&<>"']/g, "") + "</strong><br/>" +
        item.type.replace(/[&<>"']/g, "") + "<br/>" +
        item.district.replace(/[&<>"']/g, "") + ", Rwanda");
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
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm font-bold text-[#264653]">Shakisha ikigo
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Izina ry'ikigo..." className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3 font-normal outline-none focus:border-[#2A9D8F]" />
        </label>
        <label className="text-sm font-bold text-[#264653]">Akarere
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option>Akarere kose</option>{districts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-bold text-[#264653]">Ubwoko bw'ikigo
          <select value={type} onChange={(e) => setType(e.target.value)} className="mt-2 w-full rounded-xl border border-[#D1F4F2] bg-white px-4 py-3">
            <option>Byose</option><option>Hospital</option><option>Health Center</option><option>Pharmacy</option><option>Clinic</option>
          </select>
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-bold text-[#264653]" aria-live="polite">{loading ? "Turimo gushaka ibigo..." : "Ibigo " + filtered.length + " byabonetse"}</p>
        <button type="button" onClick={() => { setQuery(""); setDistrict("Akarere kose"); setType("Byose"); mapInstance.current?.setView([-1.94, 29.87], 8); }} className="rounded-full border border-[#2A9D8F] px-4 py-2 font-bold text-[#264653]">Subiza ku ntangiriro</button>
      </div>
      {error && <p role="alert" className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-950">{error}</p>}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#D1F4F2]">
        <div className="bg-[#264653] px-4 py-2 text-sm font-bold text-white">Ikarita y'u Rwanda · Ifoto yo mu kirere n'imihanda</div>
        <div ref={mapElement} className="h-[420px] w-full bg-[#EAF6F5] sm:h-[560px]" aria-label="Ikarita y'u Rwanda igaragaza ibigo by'ubuzima" />
      </div>
      <p className="mt-2 text-xs leading-5 text-gray-500">Hinduranya hagati y'ifoto yo mu kirere n'ikarita isanzwe ukoresheje akamenyetso kari hejuru iburyo. Kanda ku kadomo kari ku ikarita kugira ngo ubone izina ry'ikigo. Amakuru aturuka muri Rwanda Health Facilities GIS.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {filtered.slice(0, 40).map((item) => (
          <button key={item.id} type="button" onClick={() => focusFacility(item)} className="rounded-xl border border-[#D1F4F2] bg-white p-4 text-left transition hover:border-[#2A9D8F] hover:shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wide text-[#2A9D8F]">{item.type}</span>
            <span className="mt-1 block font-extrabold text-[#264653]">{item.name}</span>
            <span className="mt-1 block text-sm text-gray-600">{item.district}{item.province ? " · " + item.province : ""}</span>
            <span className="mt-2 inline-block text-xs font-bold text-[#2A9D8F]">Erekeza ku ikarita →</span>
          </button>
        ))}
      </div>
      {filtered.length > 40 && <p className="mt-3 text-center text-sm text-gray-500">Ibyo ubona hano ni 40 bya mbere; koresha gushakisha no guhitamo akarere kugira ngo ubone ibindi {filtered.length - 40}.</p>}
      {!loading && !filtered.length && <p className="mt-5 rounded-xl bg-[#F5FFFE] p-5 text-center text-sm text-gray-600">Nta kigo cyabonetse. Gerageza guhindura ibyo washakishije.</p>}
    </div>
  );
}
