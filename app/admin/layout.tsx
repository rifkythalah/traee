import type { ReactNode } from "react";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { logoutAction } from "@/app/login/actions";
import { AdminNav } from "@/components/admin-nav";
import { SESSION_COOKIE } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;

  if (session !== "admin") {
    redirect("/login");
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:py-16">
      <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.25em] text-blue-600 uppercase">
              Admin panel
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
              Kelola operasional pengumpulan barang bekas
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              Dashboard admin dipakai untuk memantau transaksi, harga kategori,
              lokasi pengumpulan, dan laporan dampak lingkungan.
            </p>
          </div>

          <form action={logoutAction}>
            <button className="rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
              Logout
            </button>
          </form>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[290px_1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <AdminNav />
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}
