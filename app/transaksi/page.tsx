import { SectionHeading } from "@/components/section-heading";
import { TransactionForm } from "@/components/transaction-form";
import { wasteCategories } from "@/lib/mock-data";

export default function TransaksiPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10 md:py-16">
      <SectionHeading
        eyebrow="Transaksi"
        title="Buat titik masyarakat atau setor ke titik admin"
        description="Halaman masyarakat ini mengikuti workflow baru: buat titik hijau jika ingin dijemput admin, atau pilih titik biru bila ingin setor langsung ke lokasi admin."
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <TransactionForm />

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
          <p className="text-sm font-semibold tracking-[0.2em] text-emerald-600 uppercase">
            Referensi kategori
          </p>
          <div className="mt-6 space-y-4">
            {wasteCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      {category.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {category.description}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                    {category.unit}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
