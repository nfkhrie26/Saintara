import React, { useState, useEffect, useCallback } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, usePage, router } from "@inertiajs/react";
import Modal from "@/Components/Modal";
import Pagination from "@/Components/Pagination";
import PrimaryButton from "@/Components/PrimaryButton";
import PersonalUserTable from "@/Components/PersonalUserTable";
import AdminUserTable from "@/Components/AdminUserTable";
import CreateUserForm from "./Partials/CreateUserForm";
import EditUserForm from "./Partials/EditUserForm";
import EditAdminUserForm from "./Partials/EditAdminUserForm";
import CreateAdminUserForm from "./Partials/CreateAdminUserForm";
import DeleteUserForm from "./Partials/DeleteUserForm";
import { Search, Users, ShieldCheck, UserCheck } from "lucide-react";

// --- Komponen Kartu Statistik ---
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

export default function Index({ auth, filters }) {
    // 1. AMBIL DATA COUNT DARI PROPS CONTROLLER
    const {
        users,
        userType,
        countPersonal = 0,
        countAdmin = 0,
        flash,
    } = usePage().props;

    // 2. HITUNG TOTAL GABUNGAN
    const totalAllUsers = countPersonal + countAdmin;

    // State Modal
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [isCreateAdminModalOpen, setIsCreateAdminModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    // State Search & Sort
    const [searchTerm, setSearchTerm] = useState(filters.search || "");
    const [sortState, setSortState] = useState({
        field: filters.field || "created_at",
        direction: filters.direction || "desc",
    });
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

    // Auto Search
    useEffect(() => {
        if (searchTerm === (filters.search || "")) return;
        const delaySearch = setTimeout(() => {
            router.get(
                route("users.index"),
                {
                    type: userType,
                    search: searchTerm,
                    field: sortState.field,
                    direction: sortState.direction,
                },
                { preserveState: true, preserveScroll: true, replace: true }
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
                route("users.index"),
                {
                    type: userType,
                    search: searchTerm,
                    field: field,
                    direction: newDirection,
                },
                { preserveState: true, preserveScroll: true, replace: true }
            );
        },
        [sortState, searchTerm, userType]
    );

    // Modal Handlers
    const openEditModal = (user) => {
        setSelectedUser(user);
        setIsEditModalOpen(true);
    };
    const closeEditModal = () => {
        setIsEditModalOpen(false);
        setSelectedUser(null);
    };
    const openCreateModal = () => setIsCreateModalOpen(true);
    const closeCreateModal = () => setIsCreateModalOpen(false);
    const openCreateAdminModal = () => setIsCreateAdminModalOpen(true);
    const closeCreateAdminModal = () => setIsCreateAdminModalOpen(false);
    const openDeleteModal = (user) => {
        setSelectedUser(user);
        setIsDeleteModalOpen(true);
    };
    const closeDeleteModal = () => {
        setIsDeleteModalOpen(false);
        setSelectedUser(null);
    };

    // Styling Tab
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
                    Manage Users
                </h2>
            }
        >
            <Head title="Manage Users" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* --- BAGIAN 1: STATISTIK  --- */}
                    {/* flash message */}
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
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard
                            title="Total Users"
                            value={totalAllUsers} // GABUNGAN PERSONAL + ADMIN
                            subtext="Semua user terdaftar"
                            icon={Users}
                            color="bg-yellow-500"
                        />
                        <StatCard
                            title="Personal Users"
                            value={countPersonal} // KHUSUS PERSONAL
                            subtext="Akun individu"
                            icon={UserCheck}
                            color="bg-orange-500"
                        />
                        <StatCard
                            title="Admin Instansi"
                            value={countAdmin} // KHUSUS ADMIN
                            subtext="Akun sekolah/lembaga"
                            icon={ShieldCheck}
                            color="bg-red-500"
                        />
                    </div>

                    {/* --- BAGIAN 2: TABS PILIHAN --- */}
                    <div className="flex justify-center gap-4 pb-2">
                        <Link
                            href={route("users.index", { type: "personal" })}
                            preserveState
                            replace
                            className={`${tabBase} ${
                                userType === "personal"
                                    ? tabActive
                                    : tabInactive
                            }`}
                        >
                            Personal Users
                        </Link>
                        <Link
                            href={route("users.index", { type: "admin" })}
                            preserveState
                            replace
                            className={`${tabBase} ${
                                userType === "admin" ? tabActive : tabInactive
                            }`}
                        >
                            Admin Instansi
                        </Link>
                    </div>

                    {/* --- BAGIAN 3: MAIN CONTENT --- */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg border border-gray-200">
                        <div className="p-6 text-gray-900">
                            {/* HEADER CARD */}
                            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                                <div className="flex items-center gap-3 w-full md:w-auto">
                                    <h3 className="text-xl font-bold text-gray-800">
                                        Daftar{" "}
                                        {userType === "admin"
                                            ? "Admin Instansi"
                                            : "Personal User"}
                                    </h3>
                                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                                        {users.total} Data
                                    </span>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                                    <div className="relative w-full sm:w-64 group">
                                        <input
                                            type="text"
                                            placeholder="Cari nama atau email..."
                                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-yellow-500 focus:border-yellow-500 text-sm transition-shadow group-hover:shadow-sm"
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                        />
                                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400 group-hover:text-yellow-500 transition-colors" />
                                    </div>

                                    <PrimaryButton
                                        onClick={
                                            userType === "personal"
                                                ? openCreateModal
                                                : openCreateAdminModal
                                        }
                                        className="!bg-gray-900 hover:!bg-black whitespace-nowrap h-[42px] flex items-center"
                                    >
                                        + Tambah User
                                    </PrimaryButton>
                                </div>
                            </div>

                            {/* TABEL */}
                            <div className="overflow-x-auto">
                                {userType === "personal" ? (
                                    <PersonalUserTable
                                        data={users.data}
                                        onEditClick={openEditModal}
                                        filters={filters}
                                        onSort={handleSort}
                                        onDeleteClick={openDeleteModal}
                                    />
                                ) : (
                                    <AdminUserTable
                                        data={users.data}
                                        onEditClick={openEditModal}
                                        filters={filters}
                                        onSort={handleSort}
                                        onDeleteClick={openDeleteModal}
                                    />
                                )}

                                {/* PAGINATION */}
                                <div className="mt-6 flex justify-center">
                                    <Pagination links={users.links} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- MODALS --- */}
            <Modal show={isEditModalOpen} onClose={closeEditModal}>
                {selectedUser &&
                    (userType === "personal" ? (
                        <EditUserForm
                            key={selectedUser.id}
                            user={selectedUser}
                            onClose={closeEditModal}
                        />
                    ) : (
                        <EditAdminUserForm
                            key={selectedUser.id}
                            user={selectedUser}
                            onClose={closeEditModal}
                        />
                    ))}
            </Modal>
            <Modal show={isCreateModalOpen} onClose={closeCreateModal}>
                <CreateUserForm onClose={closeCreateModal} />
            </Modal>
            <Modal
                show={isCreateAdminModalOpen}
                onClose={closeCreateAdminModal}
            >
                <CreateAdminUserForm onClose={closeCreateAdminModal} />
            </Modal>
            <Modal
                show={isDeleteModalOpen}
                onClose={closeDeleteModal}
                maxWidth="md"
            >
                {selectedUser && (
                    <DeleteUserForm
                        user={selectedUser}
                        onClose={closeDeleteModal}
                    />
                )}
            </Modal>
        </AuthenticatedLayout>
    );
}
