"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/section-heading";
import { StatCard } from "@/components/stat-card";
import { adminMetrics, adminUserRecords } from "@/lib/mock-data";
import type { AdminUserRecord } from "@/lib/types";

function statusBadgeColor(status: AdminUserRecord["status"]) {
  if (status === "aktif") {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }

  if (status === "baru") {
    return "bg-blue-50 text-blue-700 border-blue-200";
  }

  return "bg-amber-50 text-amber-700 border-amber-200";
}

export default function AdminPage() {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<AdminUserRecord | null>(null);

  const filteredUsers = useMemo(() => {
    const keyword = search.toLowerCase();

    return adminUserRecords.filter((user) => {
      return (
        user.username.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword) ||
        user.locationAddress.toLowerCase().includes(keyword)
      );
    });
  }, [search]);

  return (
    <div className="grid gap-8">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminMetrics.map((metric) => (
          <StatCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            helper={metric.helper}
          />
        ))}
      </section>

      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)] md:p-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <SectionHeading
            eyebrow="Manajemen User"
            title="Dashboard admin untuk melihat data profile masyarakat"
            description="Tabel berikut menggunakan data dummy dan menampilkan data profile masyarakat yang telah terdaftar di RecycleHub."
          />

          <div className="w-full max-w-xl rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full bg-transparent text-sm text-slate-700 outline-none"
                placeholder="Search nama, email, atau lokasi"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50 text-left text-sm text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">No</th>
                  <th className="px-6 py-4 font-medium">Username</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Alamat lokasi</th>
                  <th className="px-6 py-4 font-medium">Created dibuat akun</th>
                  <th className="px-6 py-4 font-medium">Point</th>
                  <th className="px-6 py-4 font-medium">Aksi detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredUsers.map((user, index) => (
                  <tr key={user.id} className="align-top">
                    <td className="px-6 py-5 text-sm text-slate-500">
                      {index + 1}
                    </td>
                    <td className="px-6 py-5">
                      <div>
                        <p className="font-medium text-slate-900">
                          {user.username}
                        </p>
                        <span
                          className={`mt-2 inline-flex rounded-full border px-3 py-1 text-xs ${statusBadgeColor(
                            user.status,
                          )}`}
                        >
                          {user.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600">
                      {user.email}
                    </td>
                    <td className="px-6 py-5 text-sm leading-7 text-slate-600">
                      {user.locationAddress}
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600">
                      {user.createdAt}
                    </td>
                    <td className="px-6 py-5 text-sm font-medium text-emerald-700">
                      {user.points}
                    </td>
                    <td className="px-6 py-5">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(user)}
                        className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {selectedUser ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-[32px] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
            <button
              type="button"
              onClick={() => setSelectedUser(null)}
              className="absolute top-5 right-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-sm font-semibold tracking-[0.22em] text-emerald-600 uppercase">
              Detail Profile Masyarakat
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">
              {selectedUser.username}
            </h2>
            <p className="mt-2 text-slate-600">{selectedUser.email}</p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Alamat lokasi</p>
                <p className="mt-2 leading-7 text-slate-900">
                  {selectedUser.locationAddress}
                </p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Tanggal dibuat akun</p>
                <p className="mt-2 text-slate-900">{selectedUser.createdAt}</p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Point masyarakat</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-700">
                  {selectedUser.points}
                </p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Kontak</p>
                <p className="mt-2 text-slate-900">{selectedUser.phone}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
