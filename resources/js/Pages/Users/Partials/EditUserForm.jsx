import React from "react";
import { useForm } from "@inertiajs/react";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";

// 1. Terima 'user' dan 'onClose' dari props
export default function EditUserForm({ user, onClose }) {
    // 2. Inisialisasi useForm
    const { data, setData, patch, processing, errors, reset } = useForm({
        nama_lengkap: user.nama_lengkap || "",
        name_panggilan: user.name_panggilan || "",
        email: user.email || "",
        kota: user.kota || "",
        negara: user.negara || "",
        jenis_kelamin: user.jenis_kelamin || "Laki-laki",
        golongan_darah: user.golongan_darah || "",
        tanggal_lahir: user.personal_user.tanggal_lahir || "",
    });

    // 3. Fungsi submit
    const submit = (e) => {
        e.preventDefault();
        // Kirim (PATCH) ke route 'update'
        patch(route("users.update", user.id), {
            preserveScroll: true,
            onSuccess: () => onClose(), // Jika sukses, tutup modal
        });
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900">
                Edit User: {user.nama_lengkap}
            </h2>

            <p className="mt-1 text-sm text-gray-600">
                Perbarui data user. Perubahan akan disimpan secara permanen.
            </p>

            {/* Tampilkan error database (jika ada) */}
            {errors.db && (
                <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">
                    {errors.db}
                </div>
            )}

            {/* Layout Form (Contoh 2 kolom) */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Nama Lengkap */}
                <div>
                    <InputLabel htmlFor="nama_lengkap" value="Nama Lengkap" />
                    <TextInput
                        id="nama_lengkap"
                        className="mt-1 block w-full"
                        value={data.nama_lengkap}
                        onChange={(e) =>
                            setData("nama_lengkap", e.target.value)
                        }
                    />
                    <InputError
                        message={errors.nama_lengkap}
                        className="mt-2"
                    />
                </div>

                {/* Nama Panggilan */}
                <div>
                    <InputLabel
                        htmlFor="name_panggilan"
                        value="Nama Panggilan"
                    />
                    <TextInput
                        id="name_panggilan"
                        className="mt-1 block w-full"
                        value={data.name_panggilan}
                        onChange={(e) =>
                            setData("name_panggilan", e.target.value)
                        }
                    />
                    <InputError
                        message={errors.name_panggilan}
                        className="mt-2"
                    />
                </div>

                {/* Email */}
                <div className="md:col-span-2">
                    <InputLabel htmlFor="email" value="Email" />
                    <TextInput
                        id="email"
                        type="email"
                        className="mt-1 block w-full"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                {/* Tanggal Lahir */}
                <div className="md:col-span-2">
                    <InputLabel htmlFor="tanggal_lahir" value="Tanggal Lahir" />
                    <TextInput
                        id="tanggal_lahir"
                        type="date"
                        className="mt-1 block w-full"
                        value={data.tanggal_lahir}
                        onChange={(e) =>
                            setData("tanggal_lahir", e.target.value)
                        }
                    />
                    <InputError
                        message={errors.tanggal_lahir}
                        className="mt-2"
                    />
                </div>

                {/* Kota */}
                <div>
                    <InputLabel htmlFor="kota" value="Kota" />
                    <TextInput
                        id="kota"
                        className="mt-1 block w-full"
                        value={data.kota}
                        onChange={(e) => setData("kota", e.target.value)}
                    />
                    <InputError message={errors.kota} className="mt-2" />
                </div>
                {/* Kota */}
                <div>
                    <InputLabel htmlFor="Negara" value="negara" />
                    <TextInput
                        id="negara"
                        className="mt-1 block w-full"
                        value={data.negara}
                        onChange={(e) => setData("negara", e.target.value)}
                    />
                    <InputError message={errors.negara} className="mt-2" />
                </div>
                {/* Jenis Kelamin */}
                <div>
                    <InputLabel htmlFor="jenis_kelamin" value="Jenis Kelamin" />
                    <select
                        id="jenis_kelamin"
                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                        value={data.jenis_kelamin}
                        onChange={(e) =>
                            setData("jenis_kelamin", e.target.value)
                        }
                    >
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                    </select>
                    <InputError
                        message={errors.jenis_kelamin}
                        className="mt-2"
                    />
                </div>
                {/* Golongan Darah */}
                <div>
                    <InputLabel
                        htmlFor="golongan_darah"
                        value="Golongan Darah (Opsional)"
                    />

                    <select
                        id="golongan_darah"
                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                        value={data.golongan_darah}
                        onChange={(e) =>
                            setData("golongan_darah", e.target.value)
                        }
                    >
                        <option value="">- Pilih -</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="AB">AB</option>
                        <option value="O">O</option>
                    </select>

                    <InputError
                        message={errors.golongan_darah}
                        className="mt-2"
                    />
                </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-6 flex justify-end">
                <SecondaryButton type="button" onClick={onClose}>
                    Batal
                </SecondaryButton>
                {/* ------------------------ */}

                <PrimaryButton className="ms-3" disabled={processing}>
                    Simpan Perubahan
                </PrimaryButton>
            </div>
        </form>
    );
}
