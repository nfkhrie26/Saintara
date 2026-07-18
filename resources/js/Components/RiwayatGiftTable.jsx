import React from "react";
import {
    ChevronUp,
    ChevronDown,
    ChevronsUpDown,
    Gift, // Menggunakan ikon Gift
    Coins, // Menggunakan ikon Coins untuk token
} from "lucide-react";

export default function RiwayatTesTable({ data = [], filters = {}, onSort, type }) {
    // Helper Render Icon Sorting
    const renderSortIcon = (field) => {
        if (filters.field !== field) {
            return (
                <ChevronsUpDown className="w-4 h-4 text-gray-300 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            );
        }
        return filters.direction === "asc" ? (
            <ChevronUp className="w-4 h-4 text-yellow-600 ml-1" />
        ) : (
            <ChevronDown className="w-4 h-4 text-yellow-600 ml-1" />
        );
    };

    if (data.length === 0) {
        return (
            <div className="p-6 text-center text-gray-500 border-t border-gray-100">
                Belum ada **riwayat Gift** ditemukan.
            </div>
        );
    }

    return (
        <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                <tr>
                    {/* Kolom Penerima (di-sort berdasarkan nama_penerima) */}
                    <th
                        className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                        onClick={() => onSort("nama_penerima")}
                    >
                        <div className="flex items-center">
                            {type === "gift_keluar" ? (
                                <>Nama Penerima {renderSortIcon("nama_penerima")}</>
                            ) : (
                                <>Nama Pengirim {renderSortIcon("nama_pengirim")}</>
                            )}
                        </div>

                    </th>

                    {/* Kolom Jumlah Token (di-sort berdasarkan jumlah_token) */}
                    <th
                        className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                        onClick={() => onSort("jumlah_token")}
                    >
                        <div className="flex items-center">
                            Jumlah Token {renderSortIcon("jumlah_token")}
                        </div>
                    </th>

                    {/* Kolom Pesan / Keterangan */}
                    <th className="px-6 py-3">Pesan</th>

                    {/* Kolom Tanggal Kirim (di-sort berdasarkan created_at) */}
                    <th
                        className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                        onClick={() => onSort("jumlah_token")}
                    >
                        <div className="flex items-center">
                            Jumlah Token {renderSortIcon("jumlah_token")}
                        </div>
                    </th>

                    {/* Kolom Skor / Hasil */}
                    <th
                        className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                        onClick={() => onSort("email_penerima")}
                    >
                        {type === "gift_keluar" ? (
                                <>Email Penerima {renderSortIcon("email_penerima")}</>
                            ) : (
                                <>Email Pengirim {renderSortIcon("email_pengirim")}</>
                            )}
                    </th>

                    {/* Kolom Status (Opsional) */}
                    <th className="px-6 py-3">Status</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {data.map((item) => (
                    <tr
                        key={item.id}
                        className="hover:bg-gray-50 transition-colors"
                    >
                        {/* Data: Nama Penerima & Email */}
                        <td className="px-6 py-4 font-medium text-gray-900">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
                                    <Gift className="w-4 h-4" />
                                </div>
                                <div>
                                    <span className="block">
                                        {item.nama_penerima}
                                    </span>
                                    <span className="block text-xs text-gray-500">
                                        {item.email_penerima}
                                    </span>
                                </div>
                                <span>{item.nama_user}</span>
                            </div>
                        </td>

                        {/* Data: Jumlah Token */}
                        <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                                <Coins className="w-3 h-3" />{" "}
                                {item.jumlah_token}
                            </span>
                        </td>

                        {/* Data: Pesan */}
                        <td className="px-6 py-4 text-gray-600 max-w-xs truncate">
                            {item.message || "-"}
                        </td>

                        {/* Data: Tanggal Kirim */}
                        <td className="px-6 py-4 text-gray-600">
                            {item.jumlah_token}
                        </td>
                        <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                {item.email_user}
                            </span>
                        </td>
                        <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                Completed
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
