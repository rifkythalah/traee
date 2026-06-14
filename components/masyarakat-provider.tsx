"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { Camera, MapPinned, Upload, X } from "lucide-react";

import type { CollectionPoint, UserRole } from "@/lib/types";

type CitizenProfile = {
  name: string;
  email: string;
  photoDataUrl: string | null;
  points: number;
};

type CitizenPickupInput = {
  name: string;
  latitude: number;
  longitude: number;
  address: string;
  photoDataUrl: string | null;
};

type MasyarakatContextValue = {
  sessionRole: UserRole | null;
  isCitizenLoggedIn: boolean;
  citizenProfile: CitizenProfile;
  citizenPickupPoints: CollectionPoint[];
  isPickupModalOpen: boolean;
  openPickupModal: () => void;
  closePickupModal: () => void;
  saveCitizenProfile: (profile: CitizenProfile) => void;
  addCitizenPickupPoint: (input: CitizenPickupInput) => void;
};

const PROFILE_STORAGE_KEY = "recyclehub-citizen-profile";
const PICKUP_STORAGE_KEY = "recyclehub-citizen-pickups";

const defaultCitizenProfile: CitizenProfile = {
  name: "Masyarakat RecycleHub",
  email: "masyarakat@recyclehub.demo",
  photoDataUrl: null,
  points: 120,
};

const MasyarakatContext = createContext<MasyarakatContextValue | null>(null);

function safeParseProfile(value: string | null): CitizenProfile | null {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as CitizenProfile;
  } catch {
    return null;
  }
}

function safeParsePickupPoints(value: string | null): CollectionPoint[] {
  if (!value) {
    return [];
  }

  try {
    return JSON.parse(value) as CollectionPoint[];
  } catch {
    return [];
  }
}

function districtFromAddress(address: string) {
  const trimmed = address.trim();

  if (!trimmed) {
    return "Kota Malang";
  }

  return "Kota Malang";
}

export function MasyarakatProvider({
  children,
  initialRole,
}: {
  children: ReactNode;
  initialRole: UserRole | null;
}) {
  const sessionRole = initialRole;
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);
  const [citizenProfile, setCitizenProfile] = useState<CitizenProfile>(() => {
    if (typeof window === "undefined") {
      return defaultCitizenProfile;
    }

    return (
      safeParseProfile(window.localStorage.getItem(PROFILE_STORAGE_KEY)) ??
      defaultCitizenProfile
    );
  });
  const [citizenPickupPoints, setCitizenPickupPoints] = useState<
    CollectionPoint[]
  >(() => {
    if (typeof window === "undefined") {
      return [];
    }

    return safeParsePickupPoints(window.localStorage.getItem(PICKUP_STORAGE_KEY));
  });

  useEffect(() => {
    window.localStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify(citizenProfile),
    );
  }, [citizenProfile]);

  useEffect(() => {
    window.localStorage.setItem(
      PICKUP_STORAGE_KEY,
      JSON.stringify(citizenPickupPoints),
    );
  }, [citizenPickupPoints]);

  const value = useMemo<MasyarakatContextValue>(
    () => ({
      sessionRole,
      isCitizenLoggedIn: sessionRole === "masyarakat",
      citizenProfile,
      citizenPickupPoints,
      isPickupModalOpen,
      openPickupModal: () => {
        if (sessionRole !== "masyarakat") {
          window.location.assign("/login");
          return;
        }

        setIsPickupModalOpen(true);
      },
      closePickupModal: () => setIsPickupModalOpen(false),
      saveCitizenProfile: (profile) => setCitizenProfile(profile),
      addCitizenPickupPoint: (input) => {
        const point: CollectionPoint = {
          id: `cp-warga-local-${Date.now()}`,
          name: input.name,
          district: districtFromAddress(input.address),
          address: input.address,
          hours: "Menunggu konfirmasi admin",
          services: ["Pickup masyarakat"],
          latitude: input.latitude,
          longitude: input.longitude,
          owner: "masyarakat",
          status: "menunggu penjemputan",
          description:
            "Titik penjemputan yang dibuat masyarakat melalui form RecycleHub.",
          createdBy: citizenProfile.name,
          googleMapsUrl: `https://www.google.com/maps?q=${input.latitude},${input.longitude}`,
          photoDataUrl: input.photoDataUrl,
        };

        setCitizenPickupPoints((current) => [point, ...current]);
      },
    }),
    [citizenPickupPoints, citizenProfile, isPickupModalOpen, sessionRole],
  );

  return (
    <MasyarakatContext.Provider value={value}>
      {children}
      <CitizenPickupModal />
    </MasyarakatContext.Provider>
  );
}

export function useMasyarakat() {
  const context = useContext(MasyarakatContext);

  if (!context) {
    throw new Error("useMasyarakat must be used inside MasyarakatProvider");
  }

  return context;
}

export function CitizenPickupTrigger({
  className,
  label,
}: {
  className: string;
  label: string;
}) {
  const { isCitizenLoggedIn, openPickupModal } = useMasyarakat();

  if (!isCitizenLoggedIn) {
    return (
      <Link href="/login" className={className}>
        {label}
      </Link>
    );
  }

  return (
    <button type="button" onClick={openPickupModal} className={className}>
      {label}
    </button>
  );
}

function CitizenPickupModal() {
  const { isPickupModalOpen, closePickupModal, addCitizenPickupPoint } =
    useMasyarakat();
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  async function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      setPhotoDataUrl(null);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPhotoDataUrl(String(reader.result ?? ""));
    };

    reader.readAsDataURL(file);
  }

  function handleSubmit(formData: FormData) {
    const name = String(formData.get("name") ?? "").trim();
    const latitude = Number(formData.get("latitude") ?? 0);
    const longitude = Number(formData.get("longitude") ?? 0);
    const address = String(formData.get("address") ?? "").trim();

    addCitizenPickupPoint({
      name,
      latitude,
      longitude,
      address,
      photoDataUrl,
    });

    setIsSubmitted(true);

    window.setTimeout(() => {
      setIsSubmitted(false);
      setPhotoDataUrl(null);
      closePickupModal();
    }, 900);
  }

  if (!isPickupModalOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-[32px] bg-white p-6 shadow-[0_24px_80px_rgba(15,23,42,0.2)] md:p-8">
        <button
          type="button"
          onClick={closePickupModal}
          className="absolute top-5 right-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
            <MapPinned className="h-4 w-4" />
            Form titik penjemputan masyarakat
          </div>
          <h2 className="text-3xl font-semibold text-slate-900">
            Buat titik lokasi penjemputan
          </h2>
          <p className="text-base leading-7 text-slate-600">
            Isi data lokasi penjemputan dengan lengkap. Setelah dikirim, titik
            masyarakat langsung ditampilkan pada peta interaktif.
          </p>
        </div>

        <form action={handleSubmit} className="mt-8 grid gap-5">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Name</span>
              <input
                name="name"
                required
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                placeholder="Contoh: Titik Jemput Sawojajar"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Latitude</span>
              <input
                name="latitude"
                type="number"
                step="any"
                required
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                placeholder="-7.982914"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Longitude</span>
              <input
                name="longitude"
                type="number"
                step="any"
                required
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                placeholder="112.630875"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">
                Upload foto barang
              </span>
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600 transition hover:border-emerald-300 hover:bg-emerald-50">
                <Upload className="h-4 w-4" />
                {photoDataUrl ? "Foto berhasil dipilih" : "Pilih foto barang"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </label>
            </label>
          </div>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">
              Alamat lengkap lokasi
            </span>
            <textarea
              name="address"
              required
              rows={4}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              placeholder="Masukkan alamat lengkap titik penjemputan di wilayah Kota Malang"
            />
          </label>

          {photoDataUrl ? (
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Camera className="h-4 w-4 text-emerald-600" />
                Preview foto barang
              </div>
              <Image
                src={photoDataUrl}
                alt="Preview foto barang"
                width={1200}
                height={720}
                unoptimized
                className="h-48 w-full rounded-[20px] object-cover"
              />
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm leading-6 text-slate-500">
              Gunakan koordinat yang berada di area Kota Malang agar titik mudah
              diverifikasi.
            </p>
            <button className="inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-emerald-700">
              {isSubmitted ? "Berhasil dikirim" : "Kirim"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
