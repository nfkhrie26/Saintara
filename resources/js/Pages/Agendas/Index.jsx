import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm, router, usePage } from "@inertiajs/react";
import Pagination from "@/Components/Pagination";
import { useState, useEffect, useCallback } from "react"; // Tambah useCallback
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import EditAgendaForm from "./Partials/EditAgendaForm";
import DeleteAgendaForm from "./Partials/DeleteAgendaForm";
import AgendaUserTable from "@/Components/AgendaUserTable";
import Modal from "@/Components/Modal";
import { Search, Plus } from "lucide-react"; // ArrowUpDown dihapus dari sini karena pindah ke Tabel

export default function AgendaIndex({ auth, agendas, filters = {} }) {
    // =================================================================
    // 1. LOGIKA BARU: SEARCH OTOMATIS & SORTING (Updated)
    // =================================================================

    // State Search & Sort (Ambil default dari controller)
    const [searchTerm, setSearchTerm] = useState(filters.search || "");
    const [sortState, setSortState] = useState({
        field: filters.field || "tanggal_acara",
        direction: filters.direction || "desc",
    });

    const { flash } = usePage().props;
    const [showFlash, setShowFlash] = useState(false);

    useEffect(() => {
        if (flash?.status) {
            setShowFlash(true);

            const timer = setTimeout(() => {
                setShowFlash(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    // --- FITUR: AUTO SEARCH (DEBOUNCE) ---
    useEffect(() => {
        if (searchTerm === (filters.search || "")) return;

        const delaySearch = setTimeout(() => {
            router.get(
                route("agendas.index"),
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

    // --- FITUR: HANDLE SORTING DARI HEADER TABEL ---
    const handleSort = useCallback(
        (field) => {
            let newDirection = "asc";

            // Jika field yang diklik sama dengan yang sedang aktif, balik arahnya
            if (sortState.field === field && sortState.direction === "asc") {
                newDirection = "desc";
            }

            setSortState({ field, direction: newDirection });

            // Langsung trigger request ke backend
            router.get(
                route("agendas.index"),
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

    // =================================================================
    // 2. LOGIKA LAMA: FORM CREATE (Tidak Berubah)
    // =================================================================
    const { data, setData, post, processing, reset, errors } = useForm({
        judul: "",
        deskripsi: "",
        lokasi: "",
        tanggal_acara: new Date(),
        image: null,
    });

    const submitCreate = (e) => {
        e.preventDefault();
        post(route("agendas.store"), {
            transform: (data) => ({
                ...data,
                // Format tanggal JS ke YYYY-MM-DD untuk MySQL
                tanggal_acara:
                    data.tanggal_acara instanceof Date
                        ? data.tanggal_acara.toISOString().split("T")[0]
                        : data.tanggal_acara,
            }),
            forceFormData: true,
            onSuccess: () => reset(),
        });
    };

    // =================================================================
    // 3. LOGIKA LAMA: MODAL EDIT & DELETE (Tidak Berubah)
    // =================================================================
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    // Handler Buka Modal Edit
    const openEditModal = (agendaItem) => {
        setSelectedUser(agendaItem);
        setIsEditModalOpen(true);
    };

    const closeEditModal = () => {
        setIsEditModalOpen(false);
        setTimeout(() => setSelectedUser(null), 200);
    };

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [agendaToDelete, setAgendaToDelete] = useState(null);
    const handleDeleteClick = (agendaItem) => {
        setAgendaToDelete(agendaItem);
        setIsDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setIsDeleteModalOpen(false);
        setTimeout(() => setAgendaToDelete(null), 200);
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Kelola Agenda" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {showFlash && flash.status && (
                        <div
                            className="bg-green-100 border-l-4 rounded-lg border-green-500 text-green-700 p-4 mb-4"
                            role="alert"
                        >
                            <p className="font-bold">Berhasil!</p>
                            <p>{flash.status}</p>
                        </div>
                    )}
                    {showFlash && flash.errors && flash.errors.db && (
                        <div className="bg-red-100 border-l-4 rounded-lg border-red-500 text-red-700 p-4 mb-4">
                            <p className="font-bold">Gagal!</p>
                            <p>{flash.errors.db}</p>
                        </div>
                    )}
                    {/* === BAGIAN ATAS: FORM CREATE & KALENDER === */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        {/* Form Input */}
                        <div className="mr-16 md:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
                                    <Plus className="w-5 h-5" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-800">
                                    Buat Agenda Baru
                                </h3>
                            </div>

                            <form onSubmit={submitCreate} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Judul Acara
                                        </label>
                                        <input
                                            type="text"
                                            value={data.judul}
                                            onChange={(e) =>
                                                setData("judul", e.target.value)
                                            }
                                            className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-500 focus:border-yellow-500 text-sm"
                                            placeholder="Contoh: Webinar Nasional"
                                        />
                                        {errors.judul && (
                                            <div className="text-red-500 text-xs mt-1">
                                                {errors.judul}
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Lokasi
                                        </label>
                                        <input
                                            type="text"
                                            value={data.lokasi}
                                            onChange={(e) =>
                                                setData(
                                                    "lokasi",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-500 focus:border-yellow-500 text-sm"
                                            placeholder="Online / Nama Gedung"
                                        />
                                        {errors.lokasi && (
                                            <div className="text-red-500 text-xs mt-1">
                                                {errors.lokasi}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Deskripsi
                                    </label>
                                    <textarea
                                        value={data.deskripsi}
                                        onChange={(e) =>
                                            setData("deskripsi", e.target.value)
                                        }
                                        rows="3"
                                        className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-500 focus:border-yellow-500 text-sm"
                                        placeholder="Jelaskan detail acara..."
                                    ></textarea>
                                    {errors.deskripsi && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.deskripsi}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Gambar Banner
                                    </label>
                                    <input
                                        type="file"
                                        onChange={(e) =>
                                            setData("image", e.target.files[0])
                                        }
                                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-50 file:text-yellow-700 hover:file:bg-yellow-100 cursor-pointer border border-gray-200 rounded-lg"
                                    />
                                    {errors.image && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.image}
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-end pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-yellow-600 text-white px-6 py-2.5 rounded-lg hover:bg-yellow-700 transition font-semibold shadow-md text-sm disabled:opacity-50 flex items-center gap-2"
                                    >
                                        {processing
                                            ? "Menyimpan..."
                                            : "Simpan Agenda"}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Kalender */}
                        <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col items-center">
                            <h3 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
                                <span className="bg-yellow-100 p-1 rounded text-yellow-600 text-xs">
                                    📅
                                </span>{" "}
                                Pilih Tanggal
                            </h3>
                            <div className="calendar-wrapper custom-calendar w-full">
                                <Calendar
                                    onChange={(date) =>
                                        setData("tanggal_acara", date)
                                    }
                                    value={data.tanggal_acara}
                                    className="border-none shadow-sm rounded-lg p-2 w-full text-sm"
                                    locale="id-ID"
                                />
                            </div>
                            <div className="mt-6 text-center p-4 bg-yellow-50 rounded-xl w-full border border-yellow-100">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-bold mb-1">
                                    Tanggal Terpilih
                                </p>
                                <p className="font-extrabold text-yellow-700 text-lg">
                                    {new Date(
                                        data.tanggal_acara
                                    ).toLocaleDateString("id-ID", {
                                        weekday: "long",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* === BAGIAN BAWAH: TABEL DAFTAR ACARA === */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-6 text-gray-900">
                            {/* --- HEADER TABEL: SEARCH SAJA (SORTING PINDAH KE TABLE) --- */}
                            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                                {/* Kiri: Judul & Total */}
                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Daftar Agenda
                                    </h3>
                                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">
                                        Total: {agendas.total} Data
                                    </span>
                                </div>

                                {/* Kanan: Search Input (Tanpa Button Search/Sort Select) */}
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

                            <div className="overflow-x-auto">
                                {/* TABEL AGENDA */}
                                <AgendaUserTable
                                    data={agendas.data}
                                    filters={filters}
                                    onSort={handleSort}
                                    onEdit={openEditModal}
                                    onDelete={handleDeleteClick}
                                />

                                {/* PAGINATION */}
                                <div className="mt-6 flex justify-center">
                                    <Pagination links={agendas.links} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MODAL EDIT --- */}
            <Modal show={isEditModalOpen} onClose={closeEditModal}>
                {selectedUser && (
                    <EditAgendaForm
                        key={selectedUser.id}
                        filters={filters}
                        agenda={selectedUser}
                        onClose={closeEditModal}
                    />
                )}
            </Modal>

            {/* MODAL DELETE */}
            <DeleteAgendaForm
                show={isDeleteModalOpen}
                onClose={closeDeleteModal}
                agenda={agendaToDelete}
            />
        </AuthenticatedLayout>
    );
}
