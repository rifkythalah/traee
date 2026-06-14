"use client";

import "leaflet/dist/leaflet.css";

import L from "leaflet";
import { useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

import { collectionPoints } from "@/lib/mock-data";
import type { PointOwner } from "@/lib/types";

type PointFilter = "semua" | PointOwner;

const filterOptions: { id: PointFilter; label: string }[] = [
  { id: "semua", label: "Semua titik" },
  { id: "admin", label: "Titik admin" },
  { id: "masyarakat", label: "Titik masyarakat" },
];

function createMarkerIcon(owner: PointOwner) {
  const color = owner === "admin" ? "#3b82f6" : "#22c55e";

  return L.divIcon({
    className: "custom-marker-wrapper",
    html: `<span style="display:flex;height:18px;width:18px;border-radius:9999px;background:${color};border:3px solid white;box-shadow:0 8px 16px rgba(15,23,42,0.22);"></span>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -10],
  });
}

export default function LeafletMapClient() {
  const [filter, setFilter] = useState<PointFilter>("semua");

  const filteredPoints = useMemo(() => {
    if (filter === "semua") {
      return collectionPoints;
    }

    return collectionPoints.filter((point) => point.owner === filter);
  }, [filter]);

  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-500" />
            Titik admin
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-500" />
            Titik masyarakat
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                filter === option.id
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <MapContainer
        center={[-7.30173, 112.77302]}
        zoom={12}
        scrollWheelZoom={false}
        className="h-[420px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredPoints.map((point) => (
          <Marker
            key={point.id}
            position={[point.latitude, point.longitude]}
            icon={createMarkerIcon(point.owner)}
          >
            <Popup>
              <div className="space-y-2">
                <p className="font-semibold text-slate-900">{point.name}</p>
                <p className="text-sm text-slate-700">{point.address}</p>
                <p className="text-sm text-slate-700">{point.description}</p>
                <p className="text-sm text-slate-700">Status: {point.status}</p>
                <p className="text-sm text-slate-700">
                  Dibuat oleh: {point.createdBy}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
