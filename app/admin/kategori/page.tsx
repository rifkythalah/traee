"use client";

import { Search, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/section-heading";
import { adminManagedItems, formatCurrency } from "@/lib/mock-data";
import type { ManagedItem } from "@/lib/types";

const emptyForm: ManagedItem = {
  id: "",
  name: "",
  sellPrice: 0,
  unit: "kg",
  description: "",
  stockStatus: "tersedia",
};

export default function AdminKategoriPage() {
  const [items, setItems] = useState(adminManagedItems);
  const [search, setSearch] = useState("");
  const [detailItem, setDetailItem] = useState<ManagedItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<ManagedItem | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [formItem, setFormItem] = useState<ManagedItem>(emptyForm);

  const filteredItems = useMemo(() => {
    const keyword = search.toLowerCase();

    return items.filter((item) => item.name.toLowerCase().includes(keyword));
  }, [items, search]);

  function openCreateModal() {
    setFormMode("create");
    setFormItem({
      ...emptyForm,
      id: `item-${Date.now()}`,
    });
  }

  function openEditModal(item: ManagedItem) {
    setFormMode("edit");
    setFormItem(item);
  }

  function closeFormModal() {
    setFormMode(null);
    setFormItem(emptyForm);
  }

  function saveItem() {
    if (formMode === "create") {
      setItems((current) => [formItem, ...current]);
    } else if (formMode === "edit") {
      setItems((current) =>
        current.map((item) => (item.id === formItem.id ? formItem : item)),
      );
    }

    closeFormModal();
  }

  function confirmDeleteItem() {
    if (!deleteItem) {
      return;
    }

    setItems((current) => current.filter((item) => item.id !== deleteItem.id));
    setDeleteItem(null);
  }

  return (
    <section className="grid gap-8">
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.05)] md:p-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <SectionHeading
            eyebrow="Manajemen Barang"
            title="Admin dapat melakukan CRUD barang yang bisa dibeli"
            description="Tabel berikut memakai data dummy untuk menampilkan daftar barang, harga jual, dan aksi edit, hapus, serta detail."
          />

          <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full bg-transparent text-sm text-slate-700 outline-none"
                placeholder="Search nama barang"
              />
            </div>
            <button
              type="button"
              onClick={openCreateModal}
              className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Tambah Barang
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50 text-left text-sm text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Nama barang</th>
                  <th className="px-6 py-4 font-medium">Harga jual</th>
                  <th className="px-6 py-4 font-medium">Satuan</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-5 font-medium text-slate-900">
                      {item.name}
                    </td>
                    <td className="px-6 py-5 text-emerald-700">
                      {formatCurrency(item.sellPrice)}/{item.unit}
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600">
                      {item.unit}
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          item.stockStatus === "tersedia"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.stockStatus}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailItem(item)}
                          className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                        >
                          Detail
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteItem(item)}
                          className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-600"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {detailItem ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
          <div className="relative w-full max-w-xl rounded-[32px] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
            <button
              type="button"
              onClick={() => setDetailItem(null)}
              className="absolute top-5 right-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-sm font-semibold tracking-[0.22em] text-emerald-600 uppercase">
              Detail Barang
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">
              {detailItem.name}
            </h2>

            <div className="mt-8 grid gap-4">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Harga jual</p>
                <p className="mt-2 text-xl font-semibold text-emerald-700">
                  {formatCurrency(detailItem.sellPrice)}/{detailItem.unit}
                </p>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-500">Deskripsi</p>
                <p className="mt-2 leading-7 text-slate-700">
                  {detailItem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {formMode ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-[32px] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
            <button
              type="button"
              onClick={closeFormModal}
              className="absolute top-5 right-5 rounded-full bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-sm font-semibold tracking-[0.22em] text-emerald-600 uppercase">
              {formMode === "create" ? "Tambah Barang" : "Edit Barang"}
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">
              {formMode === "create"
                ? "Tambah data barang baru"
                : `Edit data ${formItem.name}`}
            </h2>

            <div className="mt-8 grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-slate-700">
                    Nama barang
                  </span>
                  <input
                    value={formItem.name}
                    onChange={(event) =>
                      setFormItem((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-slate-700">
                    Harga jual
                  </span>
                  <input
                    value={formItem.sellPrice}
                    onChange={(event) =>
                      setFormItem((current) => ({
                        ...current,
                        sellPrice: Number(event.target.value),
                      }))
                    }
                    type="number"
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                  />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-slate-700">
                    Satuan
                  </span>
                  <input
                    value={formItem.unit}
                    onChange={(event) =>
                      setFormItem((current) => ({
                        ...current,
                        unit: event.target.value,
                      }))
                    }
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-slate-700">
                    Status stok
                  </span>
                  <select
                    value={formItem.stockStatus}
                    onChange={(event) =>
                      setFormItem((current) => ({
                        ...current,
                        stockStatus: event.target.value as ManagedItem["stockStatus"],
                      }))
                    }
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                  >
                    <option value="tersedia">tersedia</option>
                    <option value="terbatas">terbatas</option>
                  </select>
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-700">
                  Deskripsi
                </span>
                <textarea
                  value={formItem.description}
                  onChange={(event) =>
                    setFormItem((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  rows={4}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
                />
              </label>

              <div className="flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={closeFormModal}
                  className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={saveItem}
                  className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-medium text-white"
                >
                  Simpan Barang
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {deleteItem ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-[32px] bg-white p-8 shadow-[0_24px_80px_rgba(15,23,42,0.18)]">
            <div className="flex items-center gap-3 text-rose-600">
              <Trash2 className="h-5 w-5" />
              <p className="text-sm font-semibold tracking-[0.22em] uppercase">
                Konfirmasi Hapus
              </p>
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900">
              Hapus data barang?
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Anda yakin ingin menghapus barang <strong>{deleteItem.name}</strong>
              ? Tindakan ini hanya untuk simulasi data dummy.
            </p>

            <div className="mt-8 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteItem(null)}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDeleteItem}
                className="rounded-full bg-rose-600 px-5 py-3 text-sm font-medium text-white"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
