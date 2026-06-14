"use client";

import "leaflet/dist/leaflet.css";

import Image from "next/image";
import L from "leaflet";
import { ExternalLink, MapPinned, X } from "lucide-react";
import { useMemo, useState } from "react";
import { MapContainer, Marker, Polygon, TileLayer } from "react-leaflet";

import { useMasyarakat } from "@/components/masyarakat-provider";
import { collectionPoints, malangBoundary } from "@/lib/mock-data";
import type { CollectionPoint, PointOwner } from "@/lib/types";

function createMarkerIcon(owner: PointOwner) {
  const color = owner === "admin" ? "#2563eb" : "#16a34a";

  return L.divIcon({
    className: "malang-marker-wrapper",
    html: `<span style="display:flex;height:20px;width:20px;border-radius:9999px;background:${color};border:3px solid white;box-shadow:0 8px 16px rgba(15,23,42,0.22);"></span>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
}

export default function MalangWebGISClient() {
  const [selectedPoint, setSelectedPoint] = useState<CollectionPoint | null>(
    null,
  );
  const { citizenPickupPoints } = useMasyarakat();

  const mapPoints = useMemo(
    () => [...citizenPickupPoints, ...collectionPoints],
    [citizenPickupPoints],
  );

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-600" />
            Titik pickup masyarakat
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-blue-600" />
            Titik setor admin
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
          <MapPinned className="h-4 w-4" />
          Cakupan titik dibatasi di wilayah Kota Malang
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[24px]">
        <MapContainer
          center={[-7.982914, 112.630875]}
          zoom={12}
          scrollWheelZoom={false}
          className="h-[520px] w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Polygon
            pathOptions={{
              color: "#0f766e",
              fillColor: "#34d399",
              fillOpacity: 0.12,
              weight: 2,
            }}
            positions={malangBoundary}
          />

          {mapPoints.map((point) => (
            <Marker
              key={point.id}
              position={[point.latitude, point.longitude]}
              icon={createMarkerIcon(point.owner)}
              eventHandlers={{
                click: () => setSelectedPoint(point),
              }}
            />
          ))}
        </MapContainer>

        {selectedPoint ? (
          <div className="absolute inset-x-4 bottom-4 z-[1000] max-w-md rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-emerald-600 uppercase">
                  {selectedPoint.owner === "admin"
                    ? "Titik admin"
                    : "Titik masyarakat"}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">
                  {selectedPoint.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPoint(null)}
                className="rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <p>
                <span className="font-medium text-slate-900">Keterangan:</span>{" "}
                {selectedPoint.description}
              </p>
              <p>
                <span className="font-medium text-slate-900">Alamat:</span>{" "}
                {selectedPoint.address}
              </p>
              <p>
                <span className="font-medium text-slate-900">Wilayah:</span>{" "}
                {selectedPoint.district}, Kota Malang
              </p>
              <p>
                <span className="font-medium text-slate-900">Dibuat oleh:</span>{" "}
                {selectedPoint.createdBy}
              </p>
            </div>

            {selectedPoint.photoDataUrl ? (
              <div className="mt-4 overflow-hidden rounded-[20px] border border-slate-200">
                <Image
                  src={selectedPoint.photoDataUrl}
                  alt={`Foto barang untuk ${selectedPoint.name}`}
                  width={1200}
                  height={720}
                  unoptimized
                  className="h-44 w-full object-cover"
                />
              </div>
            ) : null}

            <a
              href={selectedPoint.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Buka di Google Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
