import { formatCurrency, transactions } from "@/lib/mock-data";

export default function AdminTransaksiPage() {
  return (
    <section className="grid gap-4">
      {transactions.map((transaction) => (
        <article
          key={transaction.id}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-500">{transaction.id}</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                {transaction.citizenName}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">
                {transaction.type}
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
                {transaction.status}
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Lokasi</p>
              <p className="mt-2 text-slate-900">{transaction.locationName}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Jadwal</p>
              <p className="mt-2 text-slate-900">{transaction.schedule}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Nominal dibayar</p>
              <p className="mt-2 text-slate-900">
                {formatCurrency(transaction.payout)}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white">
              Konfirmasi pickup
            </button>
            <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600">
              Update status
            </button>
            <button className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              Catat transaksi
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
