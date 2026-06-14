"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  ChartColumnBig,
  LayoutDashboard,
  MapPinned,
  ReceiptText,
  Users,
} from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Manajemen User", icon: Users },
  { href: "/admin/lokasi", label: "Lokasi Peta Interaktif", icon: MapPinned },
  { href: "/admin/kategori", label: "Manajemen Barang", icon: Boxes },
  { href: "/admin/transaksi", label: "Transaksi", icon: ReceiptText },
  { href: "/admin/laporan", label: "Laporan", icon: ChartColumnBig },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.05)]">
      <div className="flex items-center gap-3 rounded-[22px] bg-slate-900 px-4 py-4 text-white">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
          <LayoutDashboard className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] uppercase">
            Admin Panel
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Dashboard manajemen RecycleHub
          </p>
        </div>
      </div>

      <nav className="mt-5 grid gap-2">
        {adminLinks.map((link) => {
          const Icon = link.icon;
          const isActive =
            pathname === link.href ||
            (link.href !== "/admin" && pathname.startsWith(link.href));

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                  isActive ? "bg-emerald-100" : "bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
