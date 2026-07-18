import React, { useState, useEffect, useCallback } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import HasilTesTable from "@/Components/HasilTesTable";
import Pagination from "@/Components/Pagination"; // Pakai komponen Pagination standar
import { Search, Users, Trophy, Activity } from "lucide-react";

// --- Komponen Kartu Statistik (Tetap ada sesuai request) ---
const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200 p-6">
        <div className="flex items-center">
            <div className={`p-3 rounded-full ${color} bg-opacity-10 mr-4`}>
                <Icon className={`w-8 h-8 ${color.replace("bg-", "text-")}`} />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-xs text-gray-400">{subtext}</p>
            </div>
        </div>
    </div>
);

export default function Hasil({ auth, users, filters = {} }) {
    // Safety Check
    const { data = [], links = [], total = 0 } = users || {};

    // --- 1. LOGIKA SEARCH & SORT (SAMA PERSIS KAYAK AGENDA) ---
    const [searchTerm, setSearchTerm] = useState(filters.search || "");
    const [sortState, setSortState] = useState({
        field: filters.field || "created_at",
        direction: filters.direction || "desc",
    });

    useEffect(() => {
        if (searchTerm === (filters.search || "")) return;

        const delaySearch = setTimeout(() => {
            router.get(
                route("peserta.hasil"),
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
                route("peserta.hasil"),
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
            user={auth?.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Hasil Tes Peserta
                </h2>
            }
        >
            <Head title="Hasil Tes" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* --- BAGIAN 1: STATISTIK RINGKAS (Card Atas) --- */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Hasil"
                            value={total}
                            subtext="Peserta yang telah tes"
                            icon={Users}
                            color="bg-blue-500"
                        />
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-6 text-gray-900">
                            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Daftar Hasil Tes
                                    </h3>
                                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">
                                        Total: {total} Data
                                    </span>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                                    <div className="relative w-full sm:w-64 group">
                                        <input
                                            type="text"
                                            placeholder="Ketik untuk mencari..."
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
                                <HasilTesTable
                                    data={data}
                                    filters={filters}
                                    onSort={handleSort}
                                />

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
