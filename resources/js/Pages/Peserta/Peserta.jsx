import React, { useState, useEffect } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import PrimaryButton from "@/Components/PrimaryButton";
import ModalCustom from "@/Components/ModalCustom";
import InputTes from "@/Components/InputTes";
import {
    UploadIcon,
    Users,
    ChevronUp,
    ChevronDown,
    Search,
} from "lucide-react";

// --- KOMPONEN KECIL (Helper) ---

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

// Komponen Pagination Sederhana (Inline)
const Pagination = ({ links }) => {
    return (
        <div className="flex flex-wrap justify-center gap-1">
            {links.map((link, key) =>
                link.url === null ? (
                    <div
                        key={key}
                        className="mr-1 mb-1 px-4 py-2 text-sm leading-4 text-gray-400 border rounded"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <Link
                        key={key}
                        className={`mr-1 mb-1 px-4 py-2 text-sm leading-4 border rounded hover:bg-white focus:border-indigo-500 focus:text-indigo-500 ${
                            link.active
                                ? "bg-primary text-white border-primary"
                                : "bg-white text-gray-700"
                        }`}
                        href={link.url}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                )
            )}
        </div>
    );
};

// --- KOMPONEN UTAMA ---

export default function Peserta({ auth, users, filters = {} }) {
    // === 1. LOGIC TES MASSAL (DIPERTAHANKAN) ===
    const [jumlah_peserta, setjumlahPeserta] = useState("");
    const [email, setEmail] = useState("");
    const [alamat, setAlamat] = useState("");
    const [open, setOpen] = useState(false);
    const { nama_instansi, } = usePage().props;

    const handleStartTes = () => {
        router.post(
            route("submit-tes-instansi"),
            { nama_instansi, jumlah_peserta, email, alamat },
            {
                onSuccess: () => {
                    const pesan = encodeURIComponent(
                        `Halo, saya ingin melakukan tes karakter dengan biodata berikut:\n\n` +
                            `Nama Instansi: ${nama_instansi}\n` +
                            `Jumlah Peserta: ${jumlah_peserta}\n` +
                            `Email: ${email}\n` +
                            `Alamat: ${alamat}\n`
                    );
                    window.open(`https://wa.me/6285150542662?text=${pesan}`);
                },
            }
        );
    };

    // === 2. LOGIC SEARCH & SORT ===
    const [searchTerm, setSearchTerm] = useState(filters.search || "");

    // Gunakan setTimeout biasa pengganti debounce lodash
    useEffect(() => {
        const delaySearch = setTimeout(() => {
            if (searchTerm !== (filters.search || "")) {
                router.get(
                    route(route().current()),
                    {
                        search: searchTerm,
                        field: filters.field,
                        direction: filters.direction,
                    },
                    {
                        preserveState: true,
                        preserveScroll: true,
                        replace: true,
                    }
                );
            }
        }, 500); // Delay 500ms

        return () => clearTimeout(delaySearch);
    }, [searchTerm]);

    const handleSort = (field) => {
        let direction = "asc";
        if (filters.field === field && filters.direction === "asc") {
            direction = "desc";
        }

        router.get(
            route(route().current()),
            {
                search: searchTerm,
                field: field,
                direction: direction,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    // Helper: Icon Sort
    const renderSortIcon = (fieldName) => {
        if (filters.field !== fieldName) {
            return (
                <div className="flex flex-col ml-1 opacity-30">
                    <ChevronUp className="w-3 h-3 -mb-1" />
                    <ChevronDown className="w-3 h-3" />
                </div>
            );
        }
        return filters.direction === "asc" ? (
            <ChevronUp className="w-4 h-4 ml-1 text-indigo-600" />
        ) : (
            <ChevronDown className="w-4 h-4 ml-1 text-indigo-600" />
        );
    };

    // Helper: Header Table yang bisa diklik
    const SortableHeader = ({ label, field, className = "" }) => (
        <th
            scope="col"
            className={`px-6 py-3 text-gray-600 uppercase text-xs font-semibold cursor-pointer hover:bg-gray-50 transition-colors group ${className}`}
            onClick={() => handleSort(field)}
        >
            <div className="flex items-center">
                {label}
                {renderSortIcon(field)}
            </div>
        </th>
    );

    const totalData = users.total;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Data Peserta
                </h2>
            }
        >
            <Head title="Data Peserta" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* STATISTIK & TOMBOL MASSAL */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <StatCard
                            title="Total Peserta"
                            value={totalData}
                            subtext="Peserta terdaftar"
                            icon={Users}
                            color="bg-blue-500"
                        />
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200 p-6 flex flex-col justify-center items-start">
                            <h4 className="text-lg font-bold text-gray-800 mb-2">
                                Tes Massal Instansi
                            </h4>
                            <p className="text-sm text-gray-500 mb-4">
                                Ingin mendaftarkan banyak peserta sekaligus?
                            </p>
                            <PrimaryButton onClick={() => setOpen(true)}>
                                <UploadIcon className="w-4 h-4 mr-2" />
                                Mulai Input Massal
                            </PrimaryButton>
                        </div>
                    </div>

                    {/* MODAL INPUT MASSAL */}
                    <ModalCustom open={open} onClose={() => setOpen(false)}>
                        <h1>Isi Data Tes Massal</h1>
                        <div className="my-2 flex flex-wrap gap-3">
                            <InputTes
                                placeholder="Nama Instansi"
                                width="w-full sm:w-[47%]"
                                value={nama_instansi}
                                disabled
                            />
                            <InputTes
                                type="number"
                                placeholder="Jumlah Peserta"
                                width="w-full sm:w-[47%]"
                                value={jumlah_peserta}
                                onChange={(e) =>
                                    setjumlahPeserta(e.target.value)
                                }
                            />
                            <InputTes
                                placeholder="Email"
                                width="w-full sm:w-[47%]"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <InputTes
                                placeholder="Alamat"
                                width="w-full sm:w-[47%]"
                                value={alamat}
                                onChange={(e) => setAlamat(e.target.value)}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            *Tes massal sementara akan diarahkan ke WhatsApp
                            admin
                        </p>
                        <div className="mt-5 flex justify-center">
                            <PrimaryButton onClick={handleStartTes}>
                                SELESAI
                            </PrimaryButton>
                        </div>
                    </ModalCustom>

                    {/* CONTAINER TABEL */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-6 text-gray-900">
                            {/* Header & Search Bar */}
                            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Daftar Peserta
                                    </h3>
                                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">
                                        Total: {totalData}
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

                            {/* TABEL DATA LENGKAP (Sesuai Controller Peserta) */}
                            <div className="overflow-x-auto border rounded-lg">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                                        <tr>
                                            <SortableHeader
                                                label="Nama Instansi"
                                                field="nama_instansi"
                                            />
                                            <SortableHeader
                                                label="Jumlah Peserta"
                                                field="jumlah_peserta"
                                            />
                                            <SortableHeader
                                                label="email"
                                                field="email"
                                            />
                                            <SortableHeader
                                                label="alamat"
                                                field="alamat"
                                            />
                                            <th className="px-6 py-3">
                                                Created at
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {users.data.length > 0 ? (
                                            users.data.map((user, index) => (
                                                <tr
                                                    key={user.nama_instansi || index}
                                                    className="hover:bg-gray-50 transition-colors"
                                                >
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                        {user.nama_instansi}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {user.jumlah_peserta}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {user.email ||
                                                            "-"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {user.alamat || "-"}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        {user.created_at || "-"}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td
                                                    colSpan="9"
                                                    className="px-6 py-10 text-center text-sm text-gray-500"
                                                >
                                                    Tidak ada data peserta yang
                                                    ditemukan
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            <div className="mt-6 flex justify-center">
                                <Pagination links={users.links} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
