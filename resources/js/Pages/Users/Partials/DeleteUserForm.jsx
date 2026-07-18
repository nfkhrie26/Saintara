import React from "react";
import { useForm } from "@inertiajs/react";
import DangerButton from "@/Components/DangerButton";
import SecondaryButton from "@/Components/SecondaryButton";

export default function DeleteUserForm({ user, onClose }) {
    // 1. Siapkan 'useForm'. Kita hanya butuh 'delete' (destroy)
    const { delete: destroy, processing, errors } = useForm();

    // 2. Fungsi saat tombol "Delete" diklik
    const submit = (e) => {
        e.preventDefault();
        // Kirim request DELETE ke route 'users.destroy'
        destroy(route("users.destroy", user.id), {
            preserveScroll: true,
            onSuccess: () => onClose(), // Jika sukses, tutup modal
        });
    };

    return (
        <form onSubmit={submit} className="p-6">
            <div className="w-full mb-2 h-2 bg-red-600 flex"></div>
            <h2 className="text-lg font-bold text-gray-900">
                Apakah Anda yakin ingin menghapus user ini?
            </h2>

            <p className="mt-1 text-sm text-gray-600">
                Anda akan menghapus user: <strong>{user.nama_lengkap}</strong> (
                {user.email}).
            </p>
            <p className="mt-1 text-sm text-gray-600">
                Setelah dihapus, semua data terkait (profil, dll) akan ikut
                terhapus permanen.
            </p>

            {/* Tampilkan error (misal, jika user tidak bisa dihapus) */}
            {errors.db && (
                <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">
                    {errors.db}
                </div>
            )}

            <div className="mt-6 flex justify-end">
                <SecondaryButton type="button" onClick={onClose}>
                    Batal
                </SecondaryButton>
                <DangerButton className="ms-3" disabled={processing}>
                    Ya, Hapus User
                </DangerButton>
            </div>
        </form>
    );
}
