"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ChangeEvent } from "react";
import {
  Camera,
  LogOut,
  Mail,
  MapPin,
  Save,
  Star,
  User2,
  UserCircle2,
} from "lucide-react";

import { logoutAction } from "@/app/login/actions";
import { useMasyarakat } from "@/components/masyarakat-provider";
import { SectionHeading } from "@/components/section-heading";

export default function ProfilPage() {
  const { citizenPickupPoints, citizenProfile, isCitizenLoggedIn, saveCitizenProfile } =
    useMasyarakat();
  const [name, setName] = useState(citizenProfile.name);
  const [email, setEmail] = useState(citizenProfile.email);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(
    citizenProfile.photoDataUrl,
  );
  const [isSaved, setIsSaved] = useState(false);

  async function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPhotoDataUrl(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  }

  function handleSaveProfile() {
    saveCitizenProfile({
      ...citizenProfile,
      name,
      email,
      photoDataUrl,
    });
    setIsSaved(true);

    window.setTimeout(() => {
      setIsSaved(false);
    }, 1400);
  }

  if (!isCitizenLoggedIn) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-10 md:py-16">
        <SectionHeading
          eyebrow="Profil Masyarakat"
          title="Login masyarakat diperlukan untuk membuka halaman profil"
          description="Masuk menggunakan akun demo masyarakat agar Anda bisa mengelola nama, email, foto profil, dan point pengguna."
        />

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
          <Link
            href="/login"
            className="inline-flex rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
          >
            Login sebagai masyarakat
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-10 md:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <SectionHeading
          eyebrow="Profil Masyarakat"
          title="Kelola data profil masyarakat dan lihat point yang sudah terkumpul"
          description="Halaman ini dipakai masyarakat untuk mengubah nama, email, dan foto profil. Ringkasan point serta jumlah titik penjemputan juga ditampilkan dalam satu tampilan."
        />

        <form action={logoutAction}>
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600">
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </form>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-6">
          <div className="rounded-[30px] bg-[linear-gradient(135deg,#123524_0%,#1f6a42_100%)] p-7 text-white shadow-[0_18px_40px_rgba(15,23,42,0.15)]">
            <p className="text-sm font-semibold tracking-[0.24em] text-emerald-200 uppercase">
              Kartu Profil
            </p>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/10">
                {photoDataUrl ? (
                  <Image
                    src={photoDataUrl}
                    alt="Foto profil masyarakat"
                    width={80}
                    height={80}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserCircle2 className="h-10 w-10 text-white/80" />
                )}
              </div>

              <div>
                <h2 className="text-3xl font-semibold">{name}</h2>
                <p className="mt-1 text-emerald-100">{email}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-[28px] border border-emerald-100 bg-emerald-50 p-6">
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-emerald-600" />
                <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
                  Point Masyarakat
                </p>
              </div>
              <p className="mt-4 text-4xl font-semibold text-slate-900">
                {citizenProfile.points}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Point demo yang menandakan aktivitas masyarakat pada layanan
                RecycleHub.
              </p>
            </article>

            <article className="rounded-[28px] border border-emerald-100 bg-emerald-50 p-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-emerald-600" />
                <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
                  Titik Saya
                </p>
              </div>
              <p className="mt-4 text-4xl font-semibold text-slate-900">
                {citizenPickupPoints.length}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Total titik penjemputan yang telah dibuat dari akun masyarakat
                ini.
              </p>
            </article>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
          <p className="text-sm font-semibold tracking-[0.24em] text-emerald-600 uppercase">
            Edit Profil
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">
            Ubah nama, email, dan foto profil masyarakat
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-8 text-slate-600">
            Perubahan profil ini langsung disimpan di browser untuk kebutuhan
            demo fitur masyarakat.
          </p>

          <div className="mt-8 grid gap-5">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Nama</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <User2 className="h-4 w-4 text-emerald-600" />
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full bg-transparent outline-none"
                  placeholder="Masukkan nama masyarakat"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Mail className="h-4 w-4 text-emerald-600" />
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full bg-transparent outline-none"
                  placeholder="Masukkan email masyarakat"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">
                Foto profil
              </span>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50">
                <Camera className="h-4 w-4" />
                {photoDataUrl ? "Ganti foto profil" : "Upload foto profil"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </label>
            </label>

            {photoDataUrl ? (
              <div className="overflow-hidden rounded-[24px] border border-slate-200">
                <Image
                  src={photoDataUrl}
                  alt="Preview foto profil masyarakat"
                  width={1200}
                  height={720}
                  unoptimized
                  className="h-52 w-full object-cover"
                />
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-sm text-slate-500">
                Profil masyarakat dapat diperbarui kapan saja selama sesi demo.
              </p>
              <button
                type="button"
                onClick={handleSaveProfile}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
              >
                <Save className="h-4 w-4" />
                {isSaved ? "Tersimpan" : "Simpan Perubahan"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
