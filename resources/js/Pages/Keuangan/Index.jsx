import React from "react";
// FIX: Menggunakan path alias @/ untuk mengatasi masalah resolusi
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { CreditCard, TrendingUp, Clock } from "lucide-react";
// FIX: Menggunakan path alias @/ untuk mengatasi masalah resolusi
import { formatRupiah } from "@/Utils/helpers";

import TransaksiTable from "@/Components/TransaksiTable";

// --- Komponen Pembantu ---

// Komponen Card Ringkasan Metrik
const MetricCard = ({ icon: Icon, title, value, colorClass }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg flex items-center justify-between">
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <h3 className={`mt-1 text-3xl font-bold ${colorClass}`}>{value}</h3>
        </div>
        <Icon className={`w-10 h-10 ${colorClass} opacity-30`} />
    </div>
);

// Komponen untuk Tautan Pagination
const PaginationLink = ({ url, label, active }) => {
    let className =
        "relative inline-flex items-center px-4 py-2 text-sm font-medium border transition duration-150 ease-in-out";

    if (active) {
        className += " bg-indigo-600 text-white border-indigo-600";
    } else if (!url) {
        className +=
            " bg-gray-100 text-gray-500 cursor-not-allowed pointer-events-none";
    } else {
        className += " bg-white text-gray-700 border-gray-300 hover:bg-gray-50";
    }

    if (label.includes("Previous")) {
        className += " rounded-l-md mr-1";
    } else if (label.includes("Next")) {
        className += " rounded-r-md ml-1";
    }

    return (
        <Link
            href={url || "#"}
            className={className}
            disabled={!url}
            dangerouslySetInnerHTML={{ __html: label }}
        />
    );
};

export default function KeuanganIndex({
    auth,
    transactions,
    totalRevenue,
    pendingCount,
}) {
    // Data pagination
    const { data, links, total } = transactions;
    const pageLinks = links.slice(1, -1);
    const prevLink = links[0];
    const nextLink = links[links.length - 1];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Pengelolaan Keuangan
                </h2>
            }
        >
            <Head title="Keuangan" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* --- Ringkasan Metrik Keuangan --- */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <MetricCard
                            icon={TrendingUp}
                            title="Total Pendapatan Bersih (Settlement)"
                            value={formatRupiah(totalRevenue)}
                            colorClass="text-green-600"
                        />
                        <MetricCard
                            icon={Clock}
                            title="Transaksi Pending"
                            value={`${pendingCount} Transaksi`}
                            colorClass="text-yellow-600"
                        />
                        <MetricCard
                            icon={CreditCard}
                            title="Total Transaksi (Gross)"
                            value={`${total} Transaksi`}
                            colorClass="text-indigo-600"
                        />
                    </div>

                    {/* --- Area Daftar Transaksi --- */}
                    <div className="bg-white overflow-hidden shadow-xl sm:rounded-xl p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">
                            Riwayat Transaksi Terakhir
                        </h3>

                        {/* Tabel Transaksi menggunakan komponen TanStack baru */}
                        <TransaksiTable data={data} />

                        {/* Kontrol Pagination */}
                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between">
                            <div className="text-sm text-gray-600 mb-4 sm:mb-0">
                                Menampilkan {data.length} data di halaman ini,
                                dari total **{total}** transaksi.
                            </div>

                            <nav
                                className="relative z-0 inline-flex rounded-md shadow-sm"
                                aria-label="Pagination"
                            >
                                <PaginationLink
                                    url={prevLink.url}
                                    label="&laquo; Previous"
                                    active={false}
                                />

                                {pageLinks.map((link, index) => (
                                    <PaginationLink
                                        key={index}
                                        url={link.url}
                                        label={link.label}
                                        active={link.active}
                                    />
                                ))}

                                <PaginationLink
                                    url={nextLink.url}
                                    label="Next &raquo;"
                                    active={false}
                                />
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
