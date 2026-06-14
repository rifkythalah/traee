import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPinned, Route } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { citizenGuideSteps } from "@/lib/mock-data";

export default function CitizenGuidePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-8 md:py-10">
      <section className="rounded-[36px] bg-[linear-gradient(135deg,#052e16_0%,#059669_100%)] px-6 py-10 text-white shadow-[0_24px_60px_rgba(5,46,22,0.24)] md:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm">
              <Route className="h-4 w-4" />
              Panduan masyarakat
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Cara menggunakan RecycleHub bagi masyarakat secara bertahap.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-emerald-50/90">
              Halaman ini menjelaskan alur penggunaan RecycleHub dari awal
              hingga barang bekas berhasil disalurkan. Setiap langkah ditulis
              dengan bahasa yang sederhana dan ditampilkan dalam bentuk timeline
              card agar mudah diikuti saat halaman di-scroll.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#lokasi"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-emerald-800 transition hover:bg-emerald-50"
              >
                Lihat Peta Lokasi
                <MapPinned className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/15"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Landing Page
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/10 p-5">
              <p className="text-sm font-semibold tracking-[0.2em] text-emerald-100 uppercase">
                Tujuan Panduan
              </p>
              <p className="mt-4 text-lg leading-8 text-white">
              Membantu warga memahami langkah yang benar sebelum barang bekas
              disalurkan melalui pickup atau setor mandiri.
              </p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/10 p-5">
              <p className="text-sm font-semibold tracking-[0.2em] text-emerald-100 uppercase">
                Hasil Akhir
              </p>
              <p className="mt-4 text-lg leading-8 text-white">
              Barang bekas tersalurkan lebih rapi, alur layanan lebih jelas,
              dan warga merasakan manfaat lingkungan serta ekonomi.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8">
        <SectionHeading
          eyebrow="Timeline Penggunaan"
          title="Ikuti langkah-langkah ini dari awal sampai barang bekas selesai diproses"
          description="Setiap kartu di bawah menjelaskan alur yang perlu dilakukan masyarakat. Pada tampilan desktop, nomor langkah dibuat sticky agar timeline tetap terasa saat di-scroll."
        />

        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-emerald-100 lg:block" />

          <div className="grid gap-8">
            {citizenGuideSteps.map((step) => (
              <article
                key={step.number}
                className="grid gap-4 lg:grid-cols-[120px_1fr] lg:gap-8"
              >
                <div className="lg:sticky lg:top-32 lg:h-fit">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-semibold text-white shadow-[0_12px_30px_rgba(5,150,105,0.3)]">
                      {step.number}
                    </div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase lg:pl-1">
                      Langkah
                    </p>
                  </div>
                </div>

                <div className="min-h-[260px] rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)] md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold tracking-[0.2em] text-emerald-600 uppercase">
                        Step {step.number}
                      </p>
                      <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-900">
                        {step.title}
                      </h2>
                    </div>
                    <div className="rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                      Alur warga
                    </div>
                  </div>

                  <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600">
                    {step.description}
                  </p>

                  <div className="mt-8 rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                    <p className="text-sm font-semibold tracking-[0.2em] text-slate-500 uppercase">
                      Catatan penting
                    </p>
                    <p className="mt-3 text-base leading-8 text-slate-700">
                      {step.highlight}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-emerald-100 bg-emerald-50 px-6 py-8 md:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
              Siap Menggunakan RecycleHub
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              Setelah memahami panduan, warga bisa langsung melihat titik lokasi
              pada landing page.
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-600">
              Gunakan halaman utama untuk mengecek persebaran lokasi pengumpulan
              di Kota Malang dan membuka informasi detail setiap marker.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/#lokasi"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Lihat Lokasi Sekarang
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-100"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
