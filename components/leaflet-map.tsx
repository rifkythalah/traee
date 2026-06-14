"use client";

import dynamic from "next/dynamic";

const LeafletMapClient = dynamic(() => import("./leaflet-map-client"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center rounded-[32px] border border-white/10 bg-slate-900 text-slate-300 shadow-2xl shadow-black/30">
      Memuat peta titik pengumpulan...
    </div>
  ),
});

export function LeafletMap() {
  return <LeafletMapClient />;
}
