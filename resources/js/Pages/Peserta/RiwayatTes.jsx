import React, { useState, useEffect, useCallback } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage, router } from "@inertiajs/react";
import RiwayatTesTable from "@/Components/RiwayatTesTable"; // Pastikan import ini benar
import Pagination from "@/Components/Pagination";
import {
    Search,
    ClipboardCheck, // Icon Tes
    Clock,
    CheckCircle2,
} from "lucide-react";

// --- Komponen Kartu Statistik (Sama Persis) ---
const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
    <div className="bg-white overflow-hidden shadow-sm rounded-xl p-5 border border-gray-100 flex items-start justify-between">
        <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                {title}
            </p>
            <h4 className="text-2xl font-bold text-gray-900 mt-1">{value}</h4>
            <p className="text-xs text-gray-400 mt-1">{subtext}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="w-6 h-6 text-white" />
        </div>
    </div>
);

export default function RiwayatTes({ auth, filters = {} }) {
    // Ambil data dari props (sesuaikan nama props dari controller)
    const { biodata } = usePage().props;
    const { data = [], links = [], total = 0 } = biodata || {};

    // --- 1. LOGIKA SEARCH & SORT (SAMA PERSIS) ---
    const [searchTerm, setSearchTerm] = useState(filters.search || "");
    const [sortState, setSortState] = useState({
        field: filters.field || "created_at",
        direction: filters.direction || "desc",
    });

    // Auto Search (Debounce)
    useEffect(() => {
        if (searchTerm === (filters.search || "")) return;

        const delaySearch = setTimeout(() => {
            router.get(
                route("personal.tes.history"), // Ganti nama route sesuai web.php lu
                {
                    search: searchTerm,
                    field: sortState.field,
                    direction: sortState.direction,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 300);

        return () => clearTimeout(delaySearch);
    }, [searchTerm]);

    // Handle Sort
    const handleSort = useCallback(
        (field) => {
            let newDirection = "asc";
            if (sortState.field === field && sortState.direction === "asc") {
                newDirection = "desc";
            }

            setSortState({ field, direction: newDirection });

            router.get(
                route("personal.tes.history"),
                {
                    search: searchTerm,
                    field: field,
                    direction: newDirection,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        },
        [sortState, searchTerm]
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Riwayat Tes
                </h2>
            }
        >
            <Head title="Riwayat Tes" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* --- BAGIAN 1: STATISTIK RINGKAS --- */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Tes"
                            value={total}
                            subtext="Riwayat partisipasi"
                            icon={ClipboardCheck}
                            color="bg-yellow-500"
                        />
                    </div>

                    {/* --- BAGIAN 2: MAIN CONTENT --- */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-6 text-gray-900">
                            {/* HEADER TABEL: Judul Kiri, Search Kanan */}
                            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                                {/* Kiri: Judul & Total */}
                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Daftar Riwayat Tes
                                    </h3>
                                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                                        Total: {total} Data
                                    </span>
                                </div>

                                {/* Kanan: Search Input (Style Kuning) */}
                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                                    <div className="relative w-full sm:w-64 group">
                                        <input
                                            type="text"
                                            placeholder="Cari nama tes..."
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-yellow-500 focus:border-yellow-500 text-sm transition-shadow group-hover:shadow-sm"
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                        />
                                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                                    </div>
                                </div>
                            </div>

                            {/* TABEL */}
                            <div className="overflow-x-auto">
                                <RiwayatTesTable
                                    data={data}
                                    filters={filters}
                                    onSort={handleSort}
                                />

                                {/* PAGINATION */}
                                <div className="mt-6 flex justify-center">
                                    <Pagination links={links} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
