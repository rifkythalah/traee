import { SectionHeading } from "@/components/section-heading";
import { formatCurrency, getCategoryById, transactions } from "@/lib/mock-data";

export default function RiwayatPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10 md:py-16">
      <SectionHeading
        eyebrow="Riwayat"
        title="Pantau status titik dan transaksi masyarakat"
        description="Riwayat menampilkan status request pickup dari titik hijau masyarakat maupun proses setor ke titik biru admin, lengkap dengan detail barang dan nominal cair."
      />

      <div className="grid gap-5">
        {transactions.map((transaction) => (
          <article
            key={transaction.id}
            className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm text-slate-500">{transaction.id}</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                  {transaction.type === "penjemputan"
                    ? "Request penjemputan"
                    : "Setor ke titik pengumpulan"}
                </h2>
                <p className="mt-3 text-slate-600">
                  Lokasi: {transaction.locationName} | Jadwal: {transaction.schedule}
                </p>
              </div>
              <div className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
                Status: {transaction.status}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-[1fr_0.4fr]">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-medium text-slate-500">Detail barang</p>
                <div className="mt-4 space-y-3">
                  {transaction.items.map((item) => {
                    const category = getCategoryById(item.categoryId);
                    return (
                      <div
                        key={`${transaction.id}-${item.categoryId}`}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-slate-900">
                            {category?.name ?? item.categoryId}
                          </p>
                          <p className="text-sm text-slate-500">
                            {item.weight} {category?.unit}
                          </p>
                        </div>
                        <p className="text-sm text-emerald-700">
                          {category
                            ? formatCurrency(category.price * item.weight)
                            : "-"}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[24px] border border-emerald-200 bg-emerald-50 p-5">
                <p className="text-sm text-slate-500">Nominal cair</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">
                  {formatCurrency(transaction.payout)}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {transaction.notes}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
