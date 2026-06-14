import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Leaf,
  MapPinned,
  TriangleAlert,
  Wallet,
} from "lucide-react";

import { FaqAccordion } from "@/components/landing/faq-accordion";
import { MalangWebGIS } from "@/components/landing/malang-webgis";
import { CitizenPickupTrigger } from "@/components/masyarakat-provider";
import { SectionHeading } from "@/components/section-heading";
import {
  adminCollectionPoints,
  appGoals,
  benefitStatements,
  citizenCollectionPoints,
  citizenGuideSteps,
  faqItems,
  footerLinks,
  problemStatements,
} from "@/lib/mock-data";

const heroImageUrl =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=clean%20flat%20vector%20illustration%20of%20indonesian%20citizen%20reporting%20recycling%20pickup%2C%20clipboard%2C%20waste%20management%20service%2C%20soft%20light%20background%2C%20green%20and%20white%20accent%2C%20professional%20landing%20page%20hero&image_size=landscape_16_9";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-6 py-8 md:gap-24 md:py-10">
      <section className="rounded-[42px] bg-[#f5f5f5] px-6 py-10 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Solusi pengumpulan barang bekas untuk warga
            </div>

            <div className="space-y-4">
              <h1 className="max-w-xl font-display text-3xl leading-[1.15] font-semibold text-slate-950 md:text-[3.5rem]">
                Ubah barang bekas menjadi{" "}
                <span className="text-emerald-600">uang berharga</span> dan
                lebih bermanfaat untuk menjadi kota yang bersih.
              </h1>
              <p className="max-w-lg text-base leading-8 text-slate-600 md:text-lg">
                Laporkan kebutuhan penjemputan barang bekas, pantau lokasi aktif,
                dan salurkan sampah bernilai dengan alur yang lebih rapi,
                sederhana, dan mudah dipahami masyarakat.
              </p>
              <p className="max-w-md text-sm leading-7 text-slate-500 md:text-base">
                RecycleHub membantu warga Kota Malang menghubungkan titik pickup
                masyarakat dengan layanan pengumpulan resmi secara lebih
                transparan.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <CitizenPickupTrigger
                label="Laporkan Titik Pickup"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3 font-medium text-white shadow-[0_18px_40px_rgba(22,163,74,0.25)] transition hover:bg-emerald-700"
              />
              <Link
                href="/cara-penggunaan"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-7 py-3 font-medium text-emerald-700 transition hover:bg-emerald-50"
              >
                Lihat Panduan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute right-10 top-10 hidden h-52 w-52 rounded-full bg-emerald-100 lg:block" />
            <div className="relative overflow-hidden rounded-[36px] bg-transparent">
              <Image
                src={heroImageUrl}
                alt="Ilustrasi layanan pengumpulan barang bekas berbasis lokasi di Kota Malang"
                width={1400}
                height={900}
                priority
                className="h-full min-h-[380px] w-full object-contain"
              />
              <div className="absolute left-6 bottom-8 rounded-[22px] bg-white px-5 py-4 shadow-[0_16px_30px_rgba(15,23,42,0.12)]">
                <p className="text-sm font-semibold text-emerald-600">
                  Titik pickup aktif
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Proses pengumpulan lebih cepat dan terpantau
                </p>
              </div>
              <div className="absolute right-6 top-16 rounded-[22px] bg-white px-5 py-4 shadow-[0_16px_30px_rgba(15,23,42,0.12)]">
                <p className="text-sm font-semibold text-slate-900">
                  Warga terbantu
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Barang bekas lebih mudah disalurkan
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" className="grid gap-8">
        <SectionHeading
          eyebrow="Kenapa Memilih RecycleHub"
          title="Layanan yang dibuat untuk memudahkan masyarakat menyalurkan barang bekas"
          description="Section ini dirapikan menjadi format ikon dan penjelasan singkat agar tampilannya terasa ringan seperti contoh yang Anda kirim."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-[30px] bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Leaf className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-slate-900">
              Lingkungan Lebih Bersih
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-600">
              Barang bekas rumah tangga dapat disalurkan ke titik pengumpulan
              yang tepat agar tidak menumpuk di lingkungan warga.
            </p>
          </article>

          <article className="rounded-[30px] bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Wallet className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-slate-900">
              Nilai Ekonomi Nyata
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-600">
              Kardus, botol plastik, dan minyak jelantah diubah menjadi nilai
              tambah yang lebih berguna untuk masyarakat.
            </p>
          </article>

          <article className="rounded-[30px] bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <MapPinned className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-slate-900">
              Lokasi Mudah Dicek
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-600">
              Warga bisa melihat titik pickup masyarakat dan titik resmi admin
              melalui peta interaktif yang mudah dibaca.
            </p>
          </article>

          <article className="rounded-[30px] bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Clock3 className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-slate-900">
              Alur Lebih Cepat
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-600">
              Masyarakat cukup login, membuat titik pickup, lalu menunggu proses
              penanganan dari admin.
            </p>
          </article>

          <article className="rounded-[30px] bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <ArrowRight className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold text-slate-900">
              Akses Fitur Praktis
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-600">
              Dari halaman utama, warga dapat langsung menuju panduan, peta,
              profil, dan form titik penjemputan.
            </p>
          </article>

          <article className="rounded-[30px] bg-emerald-50 p-7 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-semibold tracking-[0.24em] text-emerald-600 uppercase">
              Ringkasan Layanan
            </p>
            <h2 className="mt-5 text-2xl font-semibold text-slate-900">
              RecycleHub membantu warga dari pelaporan lokasi sampai barang
              berhasil disalurkan.
            </h2>
            <div className="mt-6 space-y-3 text-sm leading-7 text-slate-600">
              <p>Titik warga aktif: {citizenCollectionPoints.length}</p>
              <p>Drop point admin: {adminCollectionPoints.length}</p>
              <p>Alur layanan dirancang sederhana dan mudah dipahami.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-8 rounded-[32px] bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
        <SectionHeading
          eyebrow="Cara Kerja Singkat"
          title="Langkah penggunaan dibuat lebih jelas agar masyarakat cepat memahami apa yang harus dilakukan"
          description="Sebelum masuk ke panduan lengkap, tiga langkah awal ini memberi gambaran sederhana tentang alur yang akan dijalani masyarakat."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {citizenGuideSteps.slice(0, 3).map((step) => (
            <article
              key={step.number}
              className="rounded-[28px] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] p-6 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-lg font-semibold text-white">
                {step.number}
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-emerald-100 bg-emerald-50 px-6 py-5">
          <p className="max-w-2xl text-sm leading-7 text-emerald-900">
            Jika ingin melihat langkah lebih lengkap, masyarakat dapat membuka
            halaman panduan lalu melanjutkan ke pembuatan titik penjemputan.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/cara-penggunaan"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Buka Panduan Lengkap
              <ArrowRight className="h-4 w-4" />
            </Link>
            <CitizenPickupTrigger
              label="Buat Titik Lokasi"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-8 rounded-[32px] bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
        <SectionHeading
          eyebrow="Permasalahan, Tujuan, dan Manfaat"
          title="Masalah lapangan diterjemahkan menjadi tujuan dan manfaat yang lebih nyata untuk masyarakat"
          description="Tiga card berikut menjelaskan mengapa layanan ini penting untuk lingkungan masyarakat dan bagaimana perannya dalam penyaluran barang bekas."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-[24px] border border-rose-200 bg-rose-50 p-6">
            <div className="flex items-center gap-3">
              <TriangleAlert className="h-5 w-5 text-rose-600" />
              <h3 className="text-xl font-semibold text-slate-900">
                Permasalahan
              </h3>
            </div>
            <ul className="mt-5 space-y-3 text-slate-700">
              {problemStatements.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-[24px] border border-emerald-200 bg-emerald-50 p-6">
            <div className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 text-emerald-600" />
              <h3 className="text-xl font-semibold text-slate-900">Tujuan</h3>
            </div>
            <ul className="mt-5 space-y-3 text-slate-700">
              {appGoals.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-[24px] border border-emerald-200 bg-emerald-50 p-6">
            <div className="flex items-center gap-3">
              <Wallet className="h-5 w-5 text-emerald-600" />
              <h3 className="text-xl font-semibold text-slate-900">Manfaat</h3>
            </div>
            <ul className="mt-5 space-y-3 text-slate-700">
              {benefitStatements.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="lokasi" className="grid gap-8">
        <SectionHeading
          eyebrow="Lokasi Pengumpulan"
          title="Peta interaktif menampilkan titik masyarakat dan titik resmi admin secara langsung"
          description="Setelah masyarakat membuat titik penjemputan, data tersebut langsung ditambahkan ke tampilan peta. Marker hijau menunjukkan titik masyarakat, sedangkan marker biru menunjukkan lokasi resmi admin."
        />

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[24px] border border-emerald-100 bg-emerald-50 p-5">
            <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
              Marker Hijau
            </p>
            <p className="mt-3 text-base leading-7 text-slate-700">
              Menunjukkan titik pickup yang diajukan masyarakat.
            </p>
          </div>
          <div className="rounded-[24px] border border-emerald-100 bg-emerald-50 p-5">
            <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
              Marker Biru
            </p>
            <p className="mt-3 text-base leading-7 text-slate-700">
              Menunjukkan lokasi setor resmi yang dikelola admin.
            </p>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold tracking-[0.2em] text-slate-700 uppercase">
              Informasi Detail
            </p>
            <p className="mt-3 text-base leading-7 text-slate-700">
              Klik marker untuk melihat nama lokasi, alamat, dan tautan Google
              Maps.
            </p>
          </div>
        </div>

        <MalangWebGIS />
      </section>

      <section id="faq" className="grid gap-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang paling sering muncul dari masyarakat"
          description="Bagian ini membantu warga memahami fungsi halaman publik, cara login, jenis barang yang diterima, dan cara melihat lokasi layanan."
        />
        <FaqAccordion items={faqItems} />
      </section>

      <footer
        id="informasi"
        className="rounded-[32px] bg-slate-900 px-8 py-10 text-white shadow-[0_18px_40px_rgba(15,23,42,0.1)]"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold tracking-[0.25em] text-emerald-300 uppercase">
              Informasi Aplikasi
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold">
              RecycleHub Malang
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
              Halaman publik ini difokuskan untuk masyarakat yang ingin
              mengubah barang bekas menjadi nilai yang lebih bermanfaat.
              Tampilan disusun agar lebih rapi, modern, dan mudah dipahami
              ketika warga menjelajahi informasi layanan maupun membuat titik
              penjemputan.
            </p>
          </div>

          <div className="grid gap-3">
            {footerLinks.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-sm text-slate-400">
          Copyright 2026 RecycleHub Malang. Halaman informasi publik untuk
          pengumpulan barang bekas yang lebih tertata.
        </div>
      </footer>
    </div>
  );
}
