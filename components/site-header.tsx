 "use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MapPinned, Recycle } from "lucide-react";

import { useMasyarakat } from "@/components/masyarakat-provider";

const publicLinks = [
  { href: "/#tentang", label: "Tentang" },
  { href: "/#lokasi", label: "Lokasi" },
  { href: "/cara-penggunaan", label: "Cara Penggunaan" },
];

const adminLinks = [
  { href: "/", label: "Landing Page" },
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/lokasi", label: "Lokasi" },
  { href: "/admin/transaksi", label: "Transaksi" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isAdminArea = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/login";
  const navLinks = isAdminArea ? adminLinks : publicLinks;
  const { citizenProfile, isCitizenLoggedIn, openPickupModal, sessionRole } =
    useMasyarakat();
  const profileInitial =
    citizenProfile.name.trim().charAt(0).toUpperCase() || "M";

  if (isLoginPage) {
    return null;
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <Recycle className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold tracking-[0.16em] text-slate-900 uppercase">
              RecycleHub
            </p>
            <p className="truncate text-sm text-slate-500">
              Barang bekas jadi nilai tambah untuk warga.
            </p>
          </div>
        </Link>

        <div className="hidden flex-1 items-center justify-center lg:flex">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-700 transition hover:text-emerald-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {isAdminArea ? (
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            <LayoutDashboard className="h-4 w-4" />
            Area Admin
          </Link>
        ) : sessionRole === "masyarakat" && isCitizenLoggedIn ? (
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={openPickupModal}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              <MapPinned className="h-4 w-4" />
              Buat Titik Lokasi
            </button>
            <Link
              href="/profil"
              className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-emerald-100 bg-emerald-50 text-sm font-semibold text-emerald-700"
              aria-label="Profil masyarakat"
            >
              {citizenProfile.photoDataUrl ? (
                <Image
                  src={citizenProfile.photoDataUrl}
                  alt="Foto profil masyarakat"
                  width={44}
                  height={44}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                profileInitial
              )}
            </Link>
          </div>
        ) : (
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-700 transition hover:text-emerald-600"
            >
              Masuk
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Registrasi
            </Link>
          </div>
        )}
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-6 pb-4 lg:hidden">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
          >
            {link.label}
          </Link>
        ))}
        {!isAdminArea && !isLoginPage ? (
          sessionRole === "masyarakat" && isCitizenLoggedIn ? (
            <>
              <button
                type="button"
                onClick={openPickupModal}
                className="whitespace-nowrap rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
              >
                Buat Titik
              </button>
              <Link
                href="/profil"
                className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-100 bg-emerald-50 text-sm font-semibold text-emerald-700"
              >
                {citizenProfile.photoDataUrl ? (
                  <Image
                    src={citizenProfile.photoDataUrl}
                    alt="Foto profil masyarakat"
                    width={40}
                    height={40}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                ) : (
                  profileInitial
                )}
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className="whitespace-nowrap rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
            >
              Login
            </Link>
          )
        ) : null}
      </div>
    </header>
  );
}
