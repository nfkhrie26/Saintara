import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import LoginLayout from "@/Layouts/LoginLayout";
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Head, Link, useForm } from "@inertiajs/react";
import { useState } from "react";

// 1. Definisikan Opsi Paket di luar Komponen
const paketOptions = [
    "Hanya Laporan Umum",
    "Laporan Lengkap & Penempatan tim",
    "Pelatihan Online",
    "Pelatihan Tatap Muka",
];

export default function Register() {
    const [userType, setUserType] = useState("personal");

    const { data, setData, post, processing, errors, reset } = useForm({
        user_type: "personal",
        nama_lengkap: "",
        name_panggilan: "",
        email: "",
        password: "",
        password_confirmation: "",
        kota: "",
        negara: "",
        golongan_darah: "",
        jenis_kelamin: "Laki-laki",

        // Data Personal
        tanggal_lahir: "",

        // Data Admin
        nama_instansi: "",
        jumlah_anggota: "",
        paket_layanan: [], // Inisialisasi sebagai array kosong
        tanggal_pelatihan: "",
        catatan_tambahan: "",
    });

    // 2. Handler baru untuk Checkbox (Multiple)
    const handlePaketChange = (e) => {
        const { value, checked } = e.target;
        let currentPaket = [...data.paket_layanan];

        if (checked) {
            // Tambahkan ke array jika diceklis
            currentPaket.push(value);
        } else {
            // Hapus dari array jika tidak diceklis
            currentPaket = currentPaket.filter((item) => item !== value);
        }
        setData("paket_layanan", currentPaket);
    };

    const handleUserTypeChange = (e) => {
        const type = e.target.value;
        setUserType(type);
        setData("user_type", type);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <LoginLayout>
            <Head title="Register" />
            <div className="flex m-5 justify-between items-center text-2xl font-bold text-black">
                <ApplicationLogo width={70} height={70}></ApplicationLogo>
                SAINTARA
            </div>
            <div className="flex  m-5 mt-0 justify-center items-center">
                <p className="text-gray-400 text-sm md:text-md">
                    Register untuk melakukan tes karakter
                </p>
            </div>
            <form onSubmit={submit}>
                {/* Pilihan radio button untuk 'Personal' atau 'Admin Instansi' */}
                <div className="mb-4">
                    <InputLabel value="Daftar sebagai" />
                    <div className="w-full max-w-lg mx-auto px-4 sm:px-0">
                        {/* --- Pilihan Tipe User --- */}
                        <div className="flex gap-4 mt-1 mb-6">
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="user_type_selector"
                                    value="personal"
                                    checked={userType === "personal"}
                                    onChange={handleUserTypeChange}
                                    className="text-primary focus:ring-primary"
                                />
                                <span className="ms-2 text-sm font-medium text-gray-700">
                                    Personal
                                </span>
                            </label>
                            <label className="flex items-center cursor-pointer">
                                <input
                                    type="radio"
                                    name="user_type_selector"
                                    value="admin"
                                    checked={userType === "admin"}
                                    onChange={handleUserTypeChange}
                                    className="text-primary focus:ring-primary"
                                />
                                <span className="ms-2 text-sm font-medium text-gray-700">
                                    Admin Instansi/Sekolah
                                </span>
                            </label>
                        </div>

                        {/* --- GRID FORM UTAMA --- */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
                            {/* Nama Lengkap */}
                            <div>
                                <InputLabel
                                    htmlFor="nama_lengkap"
                                    value="Nama Lengkap"
                                />
                                <TextInput
                                    id="nama_lengkap"
                                    className="mt-1 block w-full"
                                    value={data.nama_lengkap}
                                    onChange={(e) =>
                                        setData("nama_lengkap", e.target.value)
                                    }
                                    isFocused={userType === "personal"}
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
                                        setData(
                                            "name_panggilan",
                                            e.target.value
                                        )
                                    }
                                />
                                <InputError
                                    message={errors.name_panggilan}
                                    className="mt-2"
                                />
                            </div>

                            {/* Email (Full Width) */}
                            <div className="md:col-span-2">
                                <InputLabel htmlFor="email" value="Email" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    className="mt-1 block w-full"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                />
                                <InputError
                                    message={errors.email}
                                    className="mt-2"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <InputLabel
                                    htmlFor="password"
                                    value="Password"
                                />
                                <TextInput
                                    id="password"
                                    type="password"
                                    className="mt-1 block w-full"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                />
                                <InputError
                                    message={errors.password}
                                    className="mt-2"
                                />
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
                                        setData(
                                            "password_confirmation",
                                            e.target.value
                                        )
                                    }
                                />
                                <InputError
                                    message={errors.password_confirmation}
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
                                    onChange={(e) =>
                                        setData("kota", e.target.value)
                                    }
                                />
                                <InputError
                                    message={errors.kota}
                                    className="mt-2"
                                />
                            </div>

                            {/* Negara */}
                            <div>
                                <InputLabel htmlFor="negara" value="Negara" />
                                <TextInput
                                    id="negara"
                                    className="mt-1 block w-full"
                                    value={data.negara}
                                    onChange={(e) =>
                                        setData("negara", e.target.value)
                                    }
                                />
                                <InputError
                                    message={errors.negara}
                                    className="mt-2"
                                />
                            </div>

                            {/* Jenis Kelamin */}
                            <div>
                                <InputLabel
                                    htmlFor="jenis_kelamin"
                                    value="Jenis Kelamin"
                                />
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

                            {/* --- Bagian Kondisional: PERSONAL --- */}
                            {userType === "personal" && (
                                <>
                                    {/* Tanggal Lahir */}
                                    <div>
                                        <InputLabel
                                            htmlFor="tanggal_lahir"
                                            value="Tanggal Lahir"
                                        />
                                        <TextInput
                                            id="tanggal_lahir"
                                            type="date"
                                            className="mt-1 block w-full"
                                            value={data.tanggal_lahir}
                                            onChange={(e) =>
                                                setData(
                                                    "tanggal_lahir",
                                                    e.target.value
                                                )
                                            }
                                            isFocused={userType === "personal"}
                                        />
                                        <InputError
                                            message={errors.tanggal_lahir}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Golongan Darah (Full Width) */}
                                    <div className="md:col-span-2">
                                        <InputLabel
                                            htmlFor="golongan_darah"
                                            value="Golongan Darah (Opsional)"
                                        />
                                        <select
                                            id="golongan_darah"
                                            className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                            value={data.golongan_darah}
                                            onChange={(e) =>
                                                setData(
                                                    "golongan_darah",
                                                    e.target.value
                                                )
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
                                </>
                            )}

                            {/* --- Bagian Kondisional: ADMIN --- */}
                            {userType === "admin" && (
                                <>
                                    {/* Nama Instansi */}
                                    <div>
                                        <InputLabel
                                            htmlFor="nama_instansi"
                                            value="Nama Instansi"
                                        />
                                        <TextInput
                                            id="nama_instansi"
                                            className="mt-1 block w-full"
                                            value={data.nama_instansi}
                                            onChange={(e) =>
                                                setData(
                                                    "nama_instansi",
                                                    e.target.value
                                                )
                                            }
                                            isFocused={userType === "admin"}
                                        />
                                        <InputError
                                            message={errors.nama_instansi}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Jumlah Anggota */}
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
                                                setData(
                                                    "jumlah_anggota",
                                                    e.target.value
                                                )
                                            }
                                        />
                                        <InputError
                                            message={errors.jumlah_anggota}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Tanggal Pelatihan */}
                                    <div>
                                        <InputLabel
                                            htmlFor="tanggal_pelatihan"
                                            value="Tanggal Pelatihan"
                                        />
                                        <TextInput
                                            id="tanggal_pelatihan"
                                            type="date"
                                            className="mt-1 block w-full"
                                            value={data.tanggal_pelatihan}
                                            onChange={(e) =>
                                                setData(
                                                    "tanggal_pelatihan",
                                                    e.target.value
                                                )
                                            }
                                        />
                                        <InputError
                                            message={errors.tanggal_pelatihan}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Jenis Paket (Full Width) */}
                                    <div className="md:col-span-2">
                                        <InputLabel value="Jenis Paket Layanan" />
                                        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {paketOptions.map((opsi) => (
                                                <label
                                                    key={opsi}
                                                    className="flex items-center"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        value={opsi}
                                                        checked={data.paket_layanan.includes(
                                                            opsi
                                                        )}
                                                        onChange={
                                                            handlePaketChange
                                                        }
                                                        className="rounded text-primary focus:ring-primary"
                                                    />
                                                    <span className="ms-2 text-sm">
                                                        {opsi}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                        <InputError
                                            message={errors.paket_layanan}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Catatan Tambahan (Full Width) */}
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
                                                setData(
                                                    "catatan_tambahan",
                                                    e.target.value
                                                )
                                            }
                                            rows={3}
                                        />
                                        <InputError
                                            message={errors.catatan_tambahan}
                                            className="mt-2"
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tombol Submit (Di luar grid) */}
                <div className="flex items-center justify-end mt-6">
                    <Link
                        href={route("login")}
                        className="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Sudah memiliki akun?
                    </Link>

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Register
                    </PrimaryButton>
                </div>
            </form>
        </LoginLayout>
    );
}
