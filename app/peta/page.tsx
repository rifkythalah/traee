import { MalangWebGIS } from "@/components/landing/malang-webgis";
import { SectionHeading } from "@/components/section-heading";
import {
  adminCollectionPoints,
  citizenCollectionPoints,
} from "@/lib/mock-data";

export default function PetaPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10 md:py-16">
      <SectionHeading
        eyebrow="WebGIS"
        title="Peta interaktif OpenStreetMap khusus wilayah Kota Malang"
        description="Halaman ini menampilkan polygon batas layanan Kota Malang, marker hijau untuk titik pickup masyarakat, dan marker biru untuk titik setor resmi yang dibuat admin."
      />

      <MalangWebGIS />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[28px] border border-emerald-200 bg-emerald-50 p-6">
          <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
            Titik hijau masyarakat
          </p>
          <div className="mt-5 grid gap-4">
            {citizenCollectionPoints.map((point) => (
              <article
                key={point.id}
                className="rounded-[22px] border border-emerald-100 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {point.name}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {point.address}
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                    {point.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{point.description}</p>
                <p className="mt-3 text-sm text-slate-500">
                  Dibuat oleh {point.createdBy}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[28px] border border-blue-200 bg-blue-50 p-6">
          <p className="text-sm font-semibold tracking-[0.2em] text-blue-700 uppercase">
            Titik biru admin
          </p>
          <div className="mt-5 grid gap-4">
            {adminCollectionPoints.map((point) => (
              <article
                key={point.id}
                className="rounded-[22px] border border-blue-100 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {point.name}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {point.address}
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    {point.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{point.description}</p>
                <p className="mt-3 text-sm text-slate-500">
                  Dibuat oleh {point.createdBy}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
