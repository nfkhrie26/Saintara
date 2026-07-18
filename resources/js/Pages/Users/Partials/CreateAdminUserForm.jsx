import React from "react";
import { useForm } from "@inertiajs/react";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";

// 1. Definisikan Opsi Paket
const paketOptions = [
    "Hanya Laporan Umum",
    "Laporan Lengkap & Penempatan tim",
    "Pelatihan Online",
    "Pelatihan Tatap Muka",
];

export default function CreateAdminUserForm({ onClose }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        nama_lengkap: "",
        name_panggilan: "",
        email: "",
        kota: "",
        negara: "",
        jenis_kelamin: "Laki-laki",
        password: "",
        password_confirmation: "",
        nama_instansi: "",
        jumlah_anggota: "",
        paket_layanan: [],
        tanggal_pelatihan: "",
        catatan_tambahan: "",
    });

    // 2. Handler baru untuk Checkbox
    const handlePaketChange = (e) => {
        const { value, checked } = e.target;
        let currentPaket = [...data.paket_layanan];
        if (checked) {
            currentPaket.push(value);
        } else {
            currentPaket = currentPaket.filter((item) => item !== value);
        }
        setData("paket_layanan", currentPaket);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("admin-users.store"), {
            preserveScroll: true,
            onSuccess: () => {
                onClose(); // Tutup modal
                reset(); // Kosongkan form setelah sukses
            },
        });
    };

    return (
        <form onSubmit={submit} className="p-6 max-h-[80vh] overflow-y-auto">
            <h2 className="text-lg font-medium text-gray-900">
                Tambah Admin User Baru
            </h2>
            <p className="mt-1 text-sm text-gray-600">
                Isi data admin user dan permintaan paket layanan.
            </p>

            {/* Tampilkan error database (jika ada) */}
            {errors.db && (
                <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">
                    {errors.db}
                </div>
            )}

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Field Khusus Admin */}
                <div>
                    <InputLabel htmlFor="nama_instansi" value="Nama Instansi" />
                    <TextInput
                        id="nama_instansi"
                        className="mt-1 block w-full"
                        value={data.nama_instansi}
                        onChange={(e) =>
                            setData("nama_instansi", e.target.value)
                        }
                        isFocused
                    />
                    <InputError
                        message={errors.nama_instansi}
                        className="mt-2"
                    />
                </div>
                <div>
                    <InputLabel
                        htmlFor="jumlah_anggota"
                        value="Jumlah Anggota"
                    />
                    <TextInput
                        id="jumlah_anggota"
                        type="number"
                        className="mt-1 block w-full"
                        value={data.jumlah_anggota}
                        onChange={(e) =>
                            setData("jumlah_anggota", e.target.value)
                        }
                    />
                    <InputError
                        message={errors.jumlah_anggota}
                        className="mt-2"
                    />
                </div>

                <hr className="md:col-span-2 my-2" />
                <h3 className="md:col-span-2 text-md font-semibold text-gray-700 mt-2">
                    Detail Paket Layanan
                </h3>

                {/* --- 3. FIELD BARU UNTUK ADMIN --- */}
                {/* Jenis Paket (Checkboxes) - Dibuat 1 kolom penuh */}
                <div className="md:col-span-2">
                    <InputLabel value="Jenis Paket Layanan" />
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {paketOptions.map((opsi) => (
                            <label key={opsi} className="flex items-center">
                                <input
                                    type="checkbox"
                                    value={opsi}
                                    checked={data.paket_layanan.includes(opsi)}
                                    onChange={handlePaketChange}
                                    className="rounded text-primary focus:ring-primary"
                                />
                                <span className="ms-2 text-sm">{opsi}</span>
                            </label>
                        ))}
                    </div>
                    <InputError
                        message={errors.paket_layanan}
                        className="mt-2"
                    />
                </div>
                <div>
                    <InputLabel
                        htmlFor="tanggal_pelatihan"
                        value="Tanggal Pelatihan yang Diinginkan"
                    />
                    <TextInput
                        id="tanggal_pelatihan"
                        type="date"
                        className="mt-1 block w-full"
                        value={data.tanggal_pelatihan}
                        onChange={(e) =>
                            setData("tanggal_pelatihan", e.target.value)
                        }
                    />
                    <InputError
                        message={errors.tanggal_pelatihan}
                        className="mt-2"
                    />
                </div>
                <div className="md:col-span-2">
                    <InputLabel
                        htmlFor="catatan_tambahan"
                        value="Catatan Tambahan"
                    />
                    <textarea
                        id="catatan_tambahan"
                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                        value={data.catatan_tambahan}
                        onChange={(e) =>
                            setData("catatan_tambahan", e.target.value)
                        }
                        rows={3}
                    />
                    <InputError
                        message={errors.catatan_tambahan}
                        className="mt-2"
                    />
                </div>
                {/* --- SELESAI FIELD BARU --- */}

                <hr className="md:col-span-2 my-2" />
                <h3 className="md:col-span-2 text-md font-semibold text-gray-700 mt-2">
                    Detail Akun Login
                </h3>

                {/* Field Umum */}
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

                {/* Password */}
                <div>
                    <InputLabel htmlFor="password" value="Password" />
                    <TextInput
                        id="password"
                        type="password"
                        className="mt-1 block w-full"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>
                {/* Konfirmasi Password */}
                <div>
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Konfirmasi Password"
                    />
                    <TextInput
                        id="password_confirmation"
                        type="password"
                        className="mt-1 block w-full"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                    />
                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                {/* Tambahan Field Umum yang Hilang */}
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
                <div>
                    <InputLabel htmlFor="negara" value="Negara" />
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
            </div>

            <div className="mt-6 flex justify-end">
                <SecondaryButton type="button" onClick={onClose}>
                    Batal
                </SecondaryButton>
                <PrimaryButton className="ms-3" disabled={processing}>
                    Buat Admin
                </PrimaryButton>
            </div>
        </form>
    );
}
