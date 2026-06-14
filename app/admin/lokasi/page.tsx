import { SectionHeading } from "@/components/section-heading";
import { MalangWebGIS } from "@/components/landing/malang-webgis";
import {
  adminCollectionPoints,
  citizenCollectionPoints,
} from "@/lib/mock-data";

export default function AdminLokasiPage() {
  return (
    <section className="grid gap-8">
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)] md:p-8">
        <SectionHeading
          eyebrow="Lokasi Peta Interaktif"
          title="Halaman admin untuk memantau titik masyarakat dan titik resmi pada peta"
          description="Tampilan ini masih memakai data dummy. Admin dapat melihat persebaran titik pickup masyarakat dan drop point resmi dalam satu area kerja."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="grid gap-6">
            <div className="rounded-[28px] border border-blue-200 bg-blue-50 p-6">
              <p className="text-sm font-semibold tracking-[0.2em] text-blue-700 uppercase">
                Titik admin aktif
              </p>
              <div className="mt-5 grid gap-4">
                {adminCollectionPoints.map((point) => (
                  <article
                    key={point.id}
                    className="rounded-[22px] border border-blue-100 bg-white p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-lg font-semibold text-slate-900">
                        {point.name}
                      </h2>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
                        {point.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {point.address}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-emerald-200 bg-emerald-50 p-6">
              <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
                Titik masyarakat
              </p>
              <div className="mt-5 grid gap-4">
                {citizenCollectionPoints.map((point) => (
                  <article
                    key={point.id}
                    className="rounded-[22px] border border-emerald-100 bg-white p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-lg font-semibold text-slate-900">
                        {point.name}
                      </h2>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
                        {point.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {point.address}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <MalangWebGIS />
          </div>
        </div>
      </div>
    </section>
  );
}
