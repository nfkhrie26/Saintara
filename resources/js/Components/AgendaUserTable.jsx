import React, { useState } from "react";
import { Pencil, Trash2, ImageOff, ArrowUpDown, Search } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

// Komponen Image Cell (Tetap sama)
const AgendaImageCell = ({ image, title }) => {
    const [isError, setIsError] = useState(false);
    if (!image || isError) {
        return (
            <div className="h-16 w-24 bg-gray-100 rounded-lg flex flex-col items-center justify-center text-gray-400 text-xs border border-gray-200 border-dashed">
                <ImageOff size={16} className="mb-1" />
                <span className="text-[10px]">No Img</span>
            </div>
        );
    }
    return (
        <div className="h-16 w-24 rounded-lg overflow-hidden border border-gray-200 shadow-sm bg-gray-50">
            <img
                src={`/${image}`}
                alt={title}
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                onError={() => setIsError(true)}
            />
        </div>
    );
};

// Tambahkan props: filters, onSort
export default function AgendaUserTable({
    data = [],
    onEdit,
    onDelete,
    filters = {},
    onSort,
}) {
    const renderSortIcon = (fieldName) => {
        const isActive = filters.field === fieldName;
        const direction = filters.direction;

        return (
            <ArrowUpDown
                className={`w-3 h-3 ml-1 transition-colors ${
                    isActive
                        ? direction === "asc"
                            ? "text-indigo-600 rotate-180"
                            : "text-indigo-600"
                        : "text-gray-300 opacity-0 group-hover:opacity-100"
                }`}
            />
        );
    };

    const headerClass =
        "px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider cursor-pointer group hover:bg-gray-100 transition-colors select-none";

    if (!data || !Array.isArray(data)) {
        return (
            <div className="p-4 text-center text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                Tidak ada data agenda.
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Gambar
                        </th>

                        {/* HEADER JUDUL (SORTABLE) */}
                        <th
                            className={headerClass}
                            onClick={() => onSort("judul")}
                        >
                            <div className="flex items-center">
                                Detail Acara {renderSortIcon("judul")}
                            </div>
                        </th>

                        {/* HEADER LOKASI (SORTABLE) */}
                        <th
                            className={headerClass}
                            onClick={() => onSort("lokasi")}
                        >
                            <div className="flex items-center">
                                Lokasi {renderSortIcon("lokasi")}
                            </div>
                        </th>

                        {/* HEADER WAKTU (SORTABLE) */}
                        <th
                            className={headerClass}
                            onClick={() => onSort("tanggal_acara")}
                        >
                            <div className="flex items-center">
                                Waktu {renderSortIcon("tanggal_acara")}
                            </div>
                        </th>

                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                            Aksi
                        </th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.length > 0 ? (
                        data.map((item) => (
                            <tr
                                key={item.id}
                                className="hover:bg-gray-50 transition-colors"
                            >
                                <td className="px-6 py-4 whitespace-nowrap align-middle">
                                    <AgendaImageCell
                                        image={item.image}
                                        title={item.judul}
                                    />
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-bold text-gray-900 text-sm">
                                        {item.judul}
                                    </div>
                                    <div className="text-xs text-gray-500 truncate max-w-[200px] mt-1">
                                        {item.deskripsi}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full border border-gray-200">
                                        {item.lokasi}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                    <div className="font-medium">
                                        {new Date(
                                            item.tanggal_acara
                                        ).toLocaleDateString("id-ID", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {new Date(
                                            item.tanggal_acara
                                        ).toLocaleDateString("id-ID", {
                                            weekday: "long",
                                        })}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-2 text-white">
                                        <PrimaryButton
                                            type="button"
                                            className="!py-1 !px-2"
                                            onClick={() => onEdit(item)}
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </PrimaryButton>
                                        <PrimaryButton
                                            type="button"
                                            className="!py-1 !px-2 bg-red-600 "
                                            onClick={() => onDelete(item)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </PrimaryButton>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan="5"
                                className="px-6 py-16 text-center text-gray-400 italic"
                            >
                                <div className="flex flex-col items-center gap-3">
                                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100">
                                        {filters.search ? (
                                            <Search className="text-gray-300 w-8 h-8" />
                                        ) : (
                                            <ImageOff className="text-gray-300 w-8 h-8" />
                                        )}
                                    </div>
                                    <span className="text-sm font-medium text-gray-500">
                                        {filters.search
                                            ? `Tidak ditemukan data untuk "${filters.search}"`
                                            : "Belum ada agenda yang ditambahkan."}
                                    </span>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
