"use client";

import { useMemo, useState } from "react";
import { CalendarDays, MapPin, Truck, Warehouse } from "lucide-react";

import { formatCurrency, wasteCategories } from "@/lib/mock-data";
import type { PickupType } from "@/lib/types";

export function TransactionForm() {
  const [transactionType, setTransactionType] =
    useState<PickupType>("penjemputan");

  const estimatedPayout = useMemo(() => {
    return wasteCategories.slice(0, 3).reduce((total, category, index) => {
      return total + category.price * (index + 1);
    }, 0);
  }, []);

  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setTransactionType("penjemputan")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
            transactionType === "penjemputan"
              ? "bg-emerald-600 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <Truck className="h-4 w-4" />
          Request penjemputan
        </button>
        <button
          type="button"
          onClick={() => setTransactionType("setor")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
            transactionType === "setor"
              ? "bg-emerald-600 text-white"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <Warehouse className="h-4 w-4" />
          Setor ke titik kumpul
        </button>
      </div>

      <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
        {transactionType === "penjemputan"
          ? "Mode ini membuat titik hijau milik masyarakat pada peta, lalu admin akan melihat dan menjadwalkan penjemputan."
          : "Mode ini dipakai untuk setor ke titik biru yang dibuat admin sebagai lokasi pengumpulan resmi."}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm text-slate-600">Nama lengkap</span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400"
            placeholder="Contoh: Nur Aisyah"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-slate-600">Nomor WhatsApp</span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400"
            placeholder="08xxxxxxxxxx"
          />
        </label>
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm text-slate-600">
            {transactionType === "penjemputan"
              ? "Alamat titik hijau masyarakat"
              : "Pilih titik pengumpulan"}
          </span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400"
            placeholder={
              transactionType === "penjemputan"
                ? "Masukkan alamat lengkap lokasi barang"
                : "Contoh: Drop Point Sukolilo Hijau"
            }
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-slate-600">Nama titik lokasi</span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400"
            placeholder={
              transactionType === "penjemputan"
                ? "Contoh: Titik Jemput RT 04 Keputih"
                : "Contoh: Drop Point Sukolilo Hijau"
            }
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm text-slate-600">Kategori utama</span>
          <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none">
            {wasteCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name} - {formatCurrency(category.price)}/{category.unit}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm text-slate-600">Estimasi berat/volume</span>
          <input
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400"
            placeholder="Contoh: 5 kg atau 3 liter"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-4 rounded-[24px] border border-emerald-200 bg-emerald-50 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-700">
            Estimasi simulasi nilai tukar
          </p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">
            {formatCurrency(estimatedPayout)}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Nilai final mengikuti verifikasi admin berdasarkan kategori dan berat.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-sm text-slate-700">
          <p className="flex items-center gap-2 font-medium">
            <CalendarDays className="h-4 w-4 text-emerald-600" />
            Jadwal rekomendasi
          </p>
          <p className="mt-2">
            Slot berikutnya tersedia besok pukul 09.00-11.00.
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
        <MapPin className="h-4 w-4 text-emerald-600" />
        Setelah dikirim, titik akan tampil di peta sesuai jenis lokasi.
      </div>
    </div>
  );
}
