"use client";

import dynamic from "next/dynamic";

const MalangWebGISClient = dynamic(() => import("./malang-webgis-client"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] items-center justify-center rounded-[28px] border border-slate-200 bg-white text-slate-500 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
      Memuat peta interaktif Kota Malang...
    </div>
  ),
});

export function MalangWebGIS() {
  return <MalangWebGISClient />;
}
