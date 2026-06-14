const reportCards = [
  {
    title: "Pengurangan sampah terukur",
    value: "3,2 ton",
    description: "Estimasi total barang bekas yang berhasil dialihkan dari sampah tercampur.",
  },
  {
    title: "Warga aktif bulan ini",
    value: "412 akun",
    description: "Masyarakat yang melakukan transaksi minimal satu kali dalam periode berjalan.",
  },
  {
    title: "Nilai ekonomi warga",
    value: "Rp 12,4 juta",
    description: "Akumulasi nominal uang tunai yang dicairkan dari barang bekas.",
  },
];

export default function AdminLaporanPage() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {reportCards.map((report) => (
        <article
          key={report.title}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.04)]"
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-emerald-600 uppercase">
            Laporan
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900">
            {report.title}
          </h2>
          <p className="mt-4 text-4xl font-semibold text-slate-900">
            {report.value}
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {report.description}
          </p>
        </article>
      ))}
    </section>
  );
}
