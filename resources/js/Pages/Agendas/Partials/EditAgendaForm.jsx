import React from "react";
import { useForm } from "@inertiajs/react";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";
import { Textarea } from "@headlessui/react";

export default function EditAgendaForm({ agenda, onClose }) {
    const { data, setData, post, processing, errors } = useForm({
        // Trik Laravel untuk upload file pada method PUT/PATCH
        _method: "PATCH",
        judul: agenda.judul || "",
        deskripsi: agenda.deskripsi || "",
        lokasi: agenda.lokasi || "",
        image: null, // Jangan diisi string URL, biarkan null
        tanggal_acara: agenda.tanggal_acara || "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("agendas.update", agenda.id), {
            preserveScroll: true,
            forceFormData: true, // Wajib untuk upload file
            transform: (data) => ({
                ...data,
                tanggal_acara:
                    data.tanggal_acara instanceof Date
                        ? data.tanggal_acara.toISOString().split("T")[0]
                        : data.tanggal_acara,
            }),
            onSuccess: () => onClose(),
        });
    };

    return (
        <form
            onSubmit={submit}
            className="p-6 max-h-[80vh] overflow-y-auto bg-white"
        >
            <h2 className="text-lg font-medium text-gray-900">Edit Agenda</h2>

            {/* Preview Gambar Lama */}
            {agenda.image && (
                <div className="mt-4 mb-2">
                    <p className="text-xs text-gray-500 mb-1">
                        Gambar Saat Ini:
                    </p>
                    <img
                        src={`/${agenda.image}`}
                        alt="Current"
                        className="h-24 rounded border shadow-sm"
                    />
                </div>
            )}

            <div className="mt-4 grid grid-cols-1 gap-4">
                <div>
                    <InputLabel htmlFor="judul" value="Judul Agenda" />
                    <TextInput
                        id="judul"
                        className="mt-1 block w-full"
                        value={data.judul}
                        onChange={(e) => setData("judul", e.target.value)}
                    />
                    <InputError message={errors.judul} className="mt-2" />
                </div>
                <div>
                    <InputLabel htmlFor="deskripsi" value="Deskripsi" />
                    <textarea
                        id="deskripsi"
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        rows="3"
                        value={data.deskripsi}
                        onChange={(e) => setData("deskripsi", e.target.value)}
                    />
                    <InputError message={errors.deskripsi} className="mt-2" />
                </div>
                <div>
                    <InputLabel htmlFor="lokasi" value="Lokasi" />
                    <TextInput
                        id="lokasi"
                        className="mt-1 block w-full"
                        value={data.lokasi}
                        onChange={(e) => setData("lokasi", e.target.value)}
                    />
                    <InputError message={errors.lokasi} className="mt-2" />
                </div>
                <div>
                    <InputLabel htmlFor="tanggal_acara" value="Tanggal Acara" />
                    <TextInput
                        type="date"
                        id="tanggal_acara"
                        className="mt-1 block w-full"
                        value={data.tanggal_acara}
                        onChange={(e) =>
                            setData("tanggal_acara", e.target.value)
                        }
                    />
                    <InputError
                        message={errors.tanggal_acara}
                        className="mt-2"
                    />
                </div>
                <div>
                    <InputLabel
                        htmlFor="image"
                        value="Ganti Gambar (Opsional)"
                    />
                    <input
                        type="file"
                        id="image"
                        className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-indigo-50 file:text-indigo-700"
                        onChange={(e) => setData("image", e.target.files[0])}
                    />
                    <InputError message={errors.image} className="mt-2" />
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
                <SecondaryButton onClick={onClose}>Batal</SecondaryButton>
                <PrimaryButton disabled={processing}>
                    {processing ? "Menyimpan..." : "Simpan Perubahan"}
                </PrimaryButton>
            </div>
        </form>
    );
}
