import React from "react";
import { useForm } from "@inertiajs/react";
import Modal from "@/Components/Modal";
import DangerButton from "@/Components/DangerButton";
import SecondaryButton from "@/Components/SecondaryButton";

export default function DeleteAgendaForm({ agenda, onClose, show }) {
    const { delete: destroy, processing, errors, reset } = useForm();
    if (!agenda || !show) {
        return null;
    }

    const submit = (e) => {
        e.preventDefault();
        destroy(route("agendas.destroy", agenda.id), {
            preserveScroll: true,
            onSuccess: () => {
                onClose();
                reset();
            },
            onFinish: () => reset(),
        });
    };

    return (
        <Modal show={show} onClose={onClose}>
            <form onSubmit={submit} className="p-6">
                <h2 className="text-lg font-bold text-gray-900">
                    Apakah Anda yakin ingin menghapus agenda ini?
                </h2>

                <p className="mt-1 text-sm text-gray-600">
                    Anda akan menghapus agenda: <strong>{agenda?.judul}</strong>
                </p>
                <p className="mt-1 text-sm text-gray-600">
                    Setelah dihapus, semua data terkait akan ikut terhapus
                    permanen.
                </p>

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
                        {processing ? "Menghapus..." : "Ya, Hapus Agenda"}
                    </DangerButton>
                </div>
            </form>
        </Modal>
    );
}
