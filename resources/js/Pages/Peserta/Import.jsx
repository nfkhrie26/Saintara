import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage, Link } from "@inertiajs/react";
import { FileSpreadsheet, Upload, AlertCircle } from "lucide-react";

// // 1. Import Komponen Tabel Baru
// import RiwayatUploadTable from "@/Components/RiwayatUploadTable";

export default function Import({ auth }) {
    // Data dummy dari controller
    const { riwayat } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Unggah Data
                </h2>
            }
        >
            <Head title="Unggah Data Peserta" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* --- CARD 1: FORM UNGGAH (TIDAK BERUBAH) --- */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-8">
                        <div className="flex items-center space-x-3 mb-2 border-b-4 border-yellow-500 pb-4 w-full">
                            <Upload className="w-6 h-6 text-black" />
                            <h3 className="text-xl font-bold text-black">
                                Unggah Data Peserta Pelatihan/Tes
                            </h3>
                        </div>

                        <p className="text-sm text-gray-600 mb-6 mt-4">
                            Alur 3 langkah mudah: 1. Unduh template - 2. Isi
                            data - 3. Unggah dan proses.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {/* Tombol Unduh */}
                            <a
                                href="#"
                                className="flex items-center justify-center px-6 py-4 border-2 border-yellow-500 rounded-lg text-black font-semibold hover:bg-yellow-50 transition group"
                            >
                                <FileSpreadsheet className="w-5 h-5 mr-2 group-hover:scale-110 transition" />
                                Unduh Format Excel Peserta
                            </a>

                            {/* Area Upload */}
                            <label className="cursor-pointer flex items-center justify-center px-6 py-4 border-2 border-dashed border-yellow-500 rounded-lg text-black font-semibold hover:bg-yellow-50 transition group">
                                <Upload className="w-5 h-5 mr-2 group-hover:-translate-y-1 transition" />
                                Masukkan Format Excell Data Peserta
                                <input
                                    type="file"
                                    className="hidden"
                                    accept=".xlsx, .xls, .csv"
                                />
                            </label>
                        </div>

                        <button className="w-full py-4 bg-[#e5b855] text-black font-bold text-lg rounded-lg shadow-md hover:bg-[#d4a844] transition mb-6 uppercase tracking-wide">
                            Proses data & Mulai Tes
                        </button>

                        <div className="flex items-start p-4 border border-red-400 rounded-lg bg-white text-red-600 text-sm">
                            <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                            <p>
                                <span className="font-bold">
                                    Pastikan data diisi sesuai format:
                                </span>{" "}
                                No, Nama, No Induk Siswa/Kelas, Tanggal Lahir,
                                Jenis Kelamin, Gol. Darah, Email Peserta Didik.
                            </p>
                        </div>
                    </div>

                    {/* --- CARD 2: TABEL RIWAYAT (MENGGUNAKAN TANSTACK) --- */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-8">
                        <h3 className="text-lg font-bold text-black mb-6">
                            Riwayat Unggahan Data (3 Bulan Terakhir)
                        </h3>

                        {/* 2. Panggil Component Tabel di sini */}
                        {/* <RiwayatUploadTable data={riwayat} /> */}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
