import React, { useState, useEffect } from "react";
import { router, Head } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import axios from "axios";
import ApplicationLogo from "@/Components/ApplicationLogo";
import {
    Loader2,
    CheckCircle,
    XCircle,
    Ticket,
    CreditCard,
    AlertCircle,
    ArrowRight,
} from "lucide-react";

export default function Demo() {
    const {
        tokenPrice = 350000,
        role = "personal",
        register = false,
        jumlah_token,
    } = usePage().props;
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState("input"); // input, waiting, success, failed
    const [externalId, setExternalId] = useState(null);
    const [error, setError] = useState(null);

    // Hitung Total Harga
    const totalAmount = quantity * tokenPrice;

    // --- LOGIKA POLLING & REDIRECT ---
    useEffect(() => {
        let interval;

        if (paymentStatus === "waiting" && externalId) {
            interval = setInterval(async () => {
                try {
                    console.log("Mengecek status pembayaran...");
                    const res = await axios.get(
                        `/payment/check-status/${externalId}`
                    );

                    const statusBackend = res.data.status;

                    if (statusBackend === "success") {
                        clearInterval(interval);
                        setPaymentStatus("success");

                        setTimeout(() => {
                            if (register === false) {
                                router.visit("/dashboard");
                            } else if (register === true) {
                                if (role === "personal") {
                                    router.visit("/generate-personal-tes");
                                } else if (role === "admin") {
                                    router.visit("/dashboard");
                                }
                            }
                        }, 3000);
                    } else if (
                        statusBackend === "failed" ||
                        statusBackend === "expired"
                    ) {
                        clearInterval(interval);
                        setPaymentStatus("failed");
                        setError("Pembayaran Gagal atau Kadaluarsa.");
                    }
                } catch (err) {
                    console.error("Polling error:", err);
                }
            }, 3000);
        }

        return () => clearInterval(interval);
    }, [paymentStatus, externalId, role, register]);

    const handlePay = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await axios.post("/payment/create", {
                quantity: quantity,
                role: role,
            });

            const { url, external_id } = response.data;

            window.open(url, "_blank");

            setExternalId(external_id);
            setPaymentStatus("waiting");
            setLoading(false);
        } catch (err) {
            setLoading(false);
            setError(
                err.response?.data?.message ||
                    "Terjadi kesalahan saat membuat transaksi."
            );
        }
    };

    // --- RENDER UI (MODIFIKASI TAMPILAN) ---
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans text-gray-800">
            <Head title="Pembelian Token" />

            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 border-l-4 border-l-yellow-400 overflow-hidden relative">
                {/* HEADER LOGO */}
                <div className="flex flex-col items-center justify-center pt-10 pb-6">
                    <div className="flex p-3 border-b-2 border-b-yellow-400 rounded-2xl mb-3">
                        <ApplicationLogo className="w-10 h-10 text-yellow-400 mx-5" />
                        <h1 className="font-black text-2xl  text-gray-900 uppercase">
                            Saintara
                        </h1>
                    </div>
                </div>

                <div className="px-8 pb-10">
                    {/* JUDUL STATUS */}
                    <h2 className="text-center text-lg font-bold text-gray-700 uppercase tracking-wide mb-8">
                        {paymentStatus === "input" && "Pembelian Token Tes"}
                        {paymentStatus === "waiting" && "Menunggu Pembayaran"}
                        {paymentStatus === "success" && "Pembayaran Berhasil!"}
                        {paymentStatus === "failed" && "Pembayaran Gagal"}
                    </h2>

                    {/* KONDISI 1: FORM INPUT */}
                    {paymentStatus === "input" && (
                        <form onSubmit={handlePay} className="space-y-6">
                            {/* Input Jumlah */}
                            {role === "personal" && (
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                        <Ticket
                                            size={16}
                                            className="text-yellow-500"
                                        />
                                        Jumlah Token
                                    </label>
                                    <div className="relative group">
                                        <input
                                            type="number"
                                            min="1"
                                            value={quantity}
                                            onChange={(e) =>
                                                setQuantity(
                                                    Math.max(
                                                        1,
                                                        parseInt(
                                                            e.target.value
                                                        ) || 0
                                                    )
                                                )
                                            }
                                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-yellow-400 focus:ring-0 transition-all text-lg font-bold text-gray-900 outline-none bg-gray-50 group-hover:bg-white"
                                        />
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-400">
                                            PCS
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Ringkasan Harga */}
                            <div className="bg-gray-900 rounded-xl p-5 text-white relative overflow-hidden shadow-lg">
                                <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-yellow-500 rounded-full opacity-20 blur-xl"></div>

                                <div className="flex justify-between text-sm text-gray-400 mb-2">
                                    {role === "admin" ? (
                                        <span>Harga Aktivasi Akun</span>
                                    ) : (
                                        <span>Harga Token Tes</span>
                                    )}
                                    <span>
                                        Rp {tokenPrice.toLocaleString("id-ID")}
                                    </span>
                                </div>
                                <div className="w-full h-px bg-gray-700 mb-3"></div>
                                <div className="flex justify-between items-end">
                                    <span className="text-sm font-medium text-gray-300">
                                        Total Bayar
                                    </span>
                                    <span className="text-2xl font-black text-yellow-400 tracking-tight">
                                        Rp {totalAmount.toLocaleString("id-ID")}
                                    </span>
                                </div>
                            </div>

                            {/* Metode Pembayaran */}
                            

                            {/* Tombol Aksi */}
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-4 rounded-xl font-bold text-gray-900 text-lg tracking-wide shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl flex items-center justify-center gap-2
                                    ${
                                        loading
                                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                            : "bg-yellow-400 hover:bg-yellow-300 active:scale-95"
                                    }`}
                            >
                                {loading ? (
                                    <>
                                        <Loader2
                                            className="animate-spin"
                                            size={20}
                                        />{" "}
                                        Memproses...
                                    </>
                                ) : (
                                    <>
                                        Bayar Sekarang <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>
                    )}

                    {/* KONDISI 2: MENUNGGU PEMBAYARAN */}
                    {paymentStatus === "waiting" && (
                        <div className="text-center py-6 space-y-6 animate-fade-in">
                            <div className="relative inline-flex justify-center items-center">
                                <div className="absolute inset-0 bg-yellow-100 rounded-full animate-ping opacity-75"></div>
                                <div className="relative bg-yellow-50 rounded-full p-6 border-4 border-white shadow-sm">
                                    <Loader2 className="w-12 h-12 text-yellow-500 animate-spin" />
                                </div>
                            </div>

                            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                                <p className="text-gray-900 font-bold text-md mb-2">
                                    Halaman Pembayaran Terbuka
                                </p>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Silakan selesaikan pembayaran di tab baru.
                                    <br />
                                    <span className="font-semibold text-yellow-600">
                                        Jangan tutup halaman ini
                                    </span>
                                    , sistem sedang memverifikasi otomatis.
                                </p>
                            </div>

                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-500 rounded-full text-xs font-bold uppercase tracking-wider border border-gray-200">
                                <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
                                Checking Status...
                            </div>
                        </div>
                    )}

                    {/* KONDISI 3: SUKSES */}
                    {paymentStatus === "success" && (
                        <div className="text-center py-4 space-y-6 animate-fade-in-up">
                            <div className="flex justify-center">
                                <div className="bg-green-50 p-5 rounded-full border-4 border-green-100 shadow-sm">
                                    <CheckCircle className="w-20 h-20 text-green-500" />
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-black text-gray-900 mb-2">
                                    Transaksi Berhasil!
                                </h3>
                                <p className="text-gray-500 text-sm">
                                    Pembayaran dikonfirmasi.
                                    <br />
                                    <span className="font-semibold text-gray-900">
                                        Token Anda siap digunakan.
                                    </span>
                                </p>
                            </div>

                            {/* Progress Bar Redirect */}
                            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                <div className="bg-green-500 h-1.5 rounded-full w-full animate-[width_3s_ease-in-out] origin-left"></div>
                            </div>
                            <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">
                                Mengalihkan ke halaman tes...
                            </p>
                        </div>
                    )}

                    {/* KONDISI 4: GAGAL / ERROR */}
                    {(paymentStatus === "failed" || error) && (
                        <div className="mt-4 text-center animate-fade-in-up">
                            <div className="flex justify-center mb-4">
                                <div className="bg-red-50 p-4 rounded-full border-4 border-red-100">
                                    <XCircle className="w-12 h-12 text-red-500" />
                                </div>
                            </div>

                            <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6">
                                <h3 className="text-red-800 font-bold mb-1">
                                    Pembayaran Gagal
                                </h3>
                                <p className="text-red-600 text-sm">
                                    {error ||
                                        "Waktu pembayaran habis atau dibatalkan."}
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setError(null);
                                    setPaymentStatus("input");
                                }}
                                className="inline-flex items-center justify-center px-6 py-3 bg-white border-2 border-gray-200 rounded-xl font-bold text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-all"
                            >
                                Coba Lagi
                            </button>
                        </div>
                    )}
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                    <div
                        style={{
                            marginTop: 20,
                            padding: 12,
                            background: "#fee2e2",
                            color: "#b91c1c",
                            borderRadius: 8,
                            fontSize: 14,
                            textAlign: "center",
                            border: "1px solid #fca5a5",
                        }}
                    >
                        {error}
                        <button
                            onClick={() => {
                                setError(null);
                                setPaymentStatus("input");
                            }}
                            style={{
                                display: "block",
                                margin: "10px auto 0",
                                background: "transparent",
                                border: "none",
                                textDecoration: "underline",
                                cursor: "pointer",
                                color: "#b91c1c",
                            }}
                        >
                            Coba Lagi
                        </button>
                    </div>
                )}
                {/* FOOTER CARD DECORATION */}
                <div className="bg-gray-50 px-8 py-4 text-center border-t border-gray-100 flex items-center justify-center gap-2">
                    <div className="h-2 w-2 bg-green-400 rounded-full"></div>
                    <p className="text-[10px] text-gray-400 font-bold tracking-wider uppercase">
                        Secure Payment by Midtrans
                    </p>
                </div>
            </div>
        </div>
    );
}
