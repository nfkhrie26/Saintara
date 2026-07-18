import React, { useState, useEffect, useCallback } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import RiwayatGiftTable from "@/Components/RiwayatGiftTable";
import Pagination from "@/Components/Pagination";
import { Search, Gift, CreditCard, Clock } from "lucide-react";

// --- Komponen Kartu Statistik (Tema Kuning) ---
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

export default function RiwayatGift({ auth, filters = {} }) {
    const { gift, giftType, jenis, total_token_keluar, total_token_masuk } = usePage().props;
    const { data = [], links = [], total = 0 } = gift || {};

    // --- 1. LOGIKA SEARCH & SORT ---
    const [searchTerm, setSearchTerm] = useState(filters.search || "");
    const [sortState, setSortState] = useState({
        field: filters.field || "created_at",
        direction: filters.direction || "desc",
    });

    // Auto Search (Debounce 300ms)
    useEffect(() => {
        if (searchTerm === (filters.search || "")) return;

        const delaySearch = setTimeout(() => {
            if(jenis === "gift_keluar"){
                router.get(
                route("personal.pengirim.gift.history"), // Pastikan route ini benar
                {
                    type: giftType, // Jaga parameter type jika ada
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
            }else{
                router.get(
                route("personal.penerima.gift.history"), // Pastikan route ini benar
                {
                    type: giftType, // Jaga parameter type jika ada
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
            }
            
        }, 300);

        return () => clearTimeout(delaySearch);
    }, [searchTerm]);

    // Handle Sorting
    const handleSort = useCallback(
        (field) => {
            let newDirection = "asc";
            if (sortState.field === field && sortState.direction === "asc") {
                newDirection = "desc";
            }

            setSortState({ field, direction: newDirection });

            router.get(
                route("personal.pengirim.gift.history"),
                {
                    type: giftType,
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
        [sortState, searchTerm, giftType]
    );

    const tabBase =
        "px-6 py-2.5 text-sm font-bold rounded-full transition-all duration-200 border";
    const tabActive = "bg-gray-900 text-white border-gray-900 shadow-md";
    const tabInactive =
        "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300";
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Riwayat Gift
                </h2>
            }
        >
            <Head title="Riwayat Gift" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* --- BAGIAN 1: STATISTIK RINGKAS --- */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {jenis === "gift_keluar" ? 
                            <>
                                <StatCard
                                    title="Total Transaksi"
                                    value={total}
                                    subtext="Riwayat pengiriman"
                                    icon={Gift}
                                    color="bg-yellow-500"
                                />
                                <StatCard
                                    title="Total Token Keluar"
                                    value={
                                        total_token_keluar
                                            ? total_token_keluar.toLocaleString("id-ID")
                                            : "0"
                                    }
                                    subtext="Akumulasi token"
                                    icon={CreditCard}
                                    color="bg-orange-500"
                                />
                            </>
                            : 
                            <>
                                <StatCard
                                    title="Total Transaksi"
                                    value={total}
                                    subtext="Riwayat pemberian"
                                    icon={Gift}
                                    color="bg-yellow-500"
                                />
                                <StatCard
                                    title="Total Token masuk"
                                    value={
                                        total_token_masuk
                                            ? total_token_masuk.toLocaleString("id-ID")
                                            : "0"
                                    }
                                    subtext="Akumulasi token"
                                    icon={CreditCard}
                                    color="bg-orange-500"
                                />
                            </>
                        }

                        
                    </div>
                    <div className="flex justify-center gap-4 pb-2">
                        <Link
                            href={route("personal.pengirim.gift.history")}
                            preserveState
                            replace
                            className={`${tabBase} ${
                                jenis === "gift_keluar"
                                    ? tabActive
                                    : tabInactive
                            }`}
                        >
                            Gift dikirim
                        </Link>
                        <Link
                            href={route("personal.penerima.gift.history")}
                            preserveState
                            replace
                            className={`${tabBase} ${
                                jenis === "gift_masuk" 
                                ? tabActive 
                                : tabInactive
                            }`}
                        >
                            Gift diterima
                        </Link>
                    </div>
                    {/* --- BAGIAN 2: MAIN CONTENT --- */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-6 text-gray-900">
                            {/* HEADER TABEL: Judul Kiri, Search Kanan */}
                            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                                {/* Kiri: Judul & Total */}
                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Daftar Penerima Gift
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
                                            placeholder="Cari penerima..."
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
                                <RiwayatGiftTable
                                    data={data}
                                    filters={filters} // Kirim state sort
                                    onSort={handleSort} // Fungsi sort
                                    type={jenis}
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
