import {
    ChevronUp,
    ChevronDown,
    ChevronsUpDown,
    CheckCircle,
    XCircle,
    Clock,
} from "lucide-react";
import PrimaryButton from "./PrimaryButton";

export default function HasilTesTable({ data = [], filters = {}, onSort }) {
    // Helper Render Icon Sorting
    const renderSortIcon = (field) => {
        if (filters.field !== field) {
            return (
                <ChevronsUpDown className="w-4 h-4 text-gray-300 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            );
        }
        return filters.direction === "asc" ? (
            <ChevronUp className="w-4 h-4 text-indigo-600 ml-1" />
        ) : (
            <ChevronDown className="w-4 h-4 text-indigo-600 ml-1" />
        );
    };

    if (data.length === 0) {
        return (
            <div className="p-6 text-center text-gray-500">
                Tidak ada data hasil ditemukan.
            </div>
        );
    }

    return (
        <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                <tr>
                    {/* KOLOM NAMA (Bisa Disortir) */}
                    <th
                        className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                        onClick={() => onSort("nama_lengkap")}
                    >
                        <div className="flex items-center">
                            Nama Peserta {renderSortIcon("nama_lengkap")}
                        </div>
                    </th>

                    {/* KOLOM tanggal_lahir (Bisa Disortir) */}
                    <th
                        className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                        onClick={() => onSort("tanggal_lahir")}
                    >
                        <div className="flex items-center">
                            Tanggal Lahir {renderSortIcon("tanggal_lahir")}
                        </div>
                    </th>

                    {/* KOLOM TANGGAL (Bisa Disortir) */}
                    <th
                        className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                        onClick={() => onSort("created_at")}
                    >
                        <div className="flex items-center">
                            Tanggal Tes {renderSortIcon("created_at")}
                        </div>
                    </th>

                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Aksi</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {data.map((item) => (
                    <tr
                        key={item.id}
                        className="hover:bg-gray-50 transition-colors"
                    >
                        <td className="px-6 py-4 font-medium text-gray-900">
                            {item.user?.nama_lengkap ||
                                item.nama_lengkap ||
                                "-"}
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                            {item.user?.tanggal_lahir ||
                                item.tanggal_lahir ||
                                "-"}
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                            {item.created_at}
                        </td>
                        <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                <CheckCircle className="w-3 h-3" /> Selesai
                            </span>
                        </td>
                        <td className="px-6 py-4">
                            <PrimaryButton className="!px-6 !py-1 font-sm hover:underline">
                                Download Hasil
                            </PrimaryButton>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
