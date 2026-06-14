export type UserRole = "masyarakat" | "admin";

export type WasteCategory = {
  id: string;
  name: string;
  unit: string;
  price: number;
  description: string;
};

export type PointOwner = "admin" | "masyarakat";

export type PointStatus = "aktif" | "menunggu penjemputan" | "dijadwalkan";

export type CollectionPoint = {
  id: string;
  name: string;
  district: string;
  address: string;
  hours: string;
  services: string[];
  latitude: number;
  longitude: number;
  owner: PointOwner;
  status: PointStatus;
  description: string;
  createdBy: string;
  googleMapsUrl: string;
  photoDataUrl?: string | null;
};

export type TransactionStatus =
  | "menunggu"
  | "dijadwalkan"
  | "diproses"
  | "selesai";

export type PickupType = "penjemputan" | "setor";

export type TransactionItem = {
  categoryId: string;
  weight: number;
};

export type Transaction = {
  id: string;
  citizenName: string;
  type: PickupType;
  locationName: string;
  schedule: string;
  status: TransactionStatus;
  payout: number;
  notes: string;
  items: TransactionItem[];
};

export type AdminMetric = {
  label: string;
  value: string;
  helper: string;
};

export type AdminUserRecord = {
  id: string;
  username: string;
  email: string;
  locationAddress: string;
  createdAt: string;
  points: number;
  phone: string;
  status: "aktif" | "baru" | "perlu verifikasi";
};

export type ManagedItem = {
  id: string;
  name: string;
  sellPrice: number;
  unit: string;
  description: string;
  stockStatus: "tersedia" | "terbatas";
};
