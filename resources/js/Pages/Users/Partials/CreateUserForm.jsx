import React from "react";
import { useForm } from "@inertiajs/react";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";

export default function CreateUserForm({ onClose }) {
    // Inisialisasi useForm dengan data KOSONG
    const { data, setData, post, processing, errors, reset } = useForm({
        nama_lengkap: "",
        name_panggilan: "",
        email: "",
        kota: "",
        negara: "",
        jenis_kelamin: "Laki-laki",
        golongan_darah: "",
        tanggal_lahir: "",
        password: "",
        password_confirmation: "",
        balance: "",
    });

    // Fungsi submit
    const submit = (e) => {
        e.preventDefault();
        post(route("users.store"), {
            preserveScroll: true,
            onSuccess: () => {
                onClose();
                reset();
            },
        });
    };

    return (
        <form onSubmit={submit} className="p-6 max-h-[80vh] overflow-y-auto">
            <h2 className="text-lg font-medium text-gray-900">
                Tambah User Personal Baru
            </h2>
            <p className="mt-1 text-sm text-gray-600">
                Isi data user baru. Mereka akan bisa login dengan email dan
                password ini.
            </p>

            {/* Tampilkan error database (jika ada) */}
            {errors.db && (
                <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">
                    {errors.db}
                </div>
            )}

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
                        isFocused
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
                {/* Balance */}
                <div className="md:col-span-2">
                    <InputLabel htmlFor="balance" value="Balance" />
                    <TextInput
                        id="balance"
                        type="number"
                        className="mt-1 block w-full"
                        value={data.balance}
                        onChange={(e) => setData("balance", e.target.value)}
                    />
                    <InputError message={errors.balance} className="mt-2" />
                </div>

                {/* Tanggal Lahir */}
                <div className="md:col-span-2">
                    <InputLabel htmlFor="tanggal_lahir" value="Tanggal Lahir" />
                    <TextInput
                        id="tanggal_lahir"
                        type="date"
                        className="mt-1 block w-full "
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
                {/* Negara */}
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

            <div className="mt-6 flex justify-end">
                <SecondaryButton type="button" onClick={onClose}>
                    Batal
                </SecondaryButton>
                <PrimaryButton className="ms-3" disabled={processing}>
                    Buat User
                </PrimaryButton>
            </div>
        </form>
    );
}
