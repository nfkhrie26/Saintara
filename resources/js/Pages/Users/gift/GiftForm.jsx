import Checkbox from "@/Components/Checkbox";
import FormCard from "@/Components/FormCard";
import InputLabel from "@/Components/InputLabel";
import InputTes from "@/Components/InputTes";
import PrimaryButton from "@/Components/PrimaryButton";
import BaseLayout from "@/Layouts/BaseLayout";
import { usePage, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function GiftForm() {
    const { flash, errors } = usePage().props;

    const [email_penerima, setEmailPenerima] = useState("");
    const [jumlah_token, setJumlahToken] = useState("");
    const [message, setMessage] = useState("");
    const [tampilkan_nama, setTampilkanNama] = useState(false);
    const [kebijakan, setKebijakan] = useState(false);
    const [processing, setProcessing] = useState(false);

    // State lokal untuk menyimpan link bayar agar tombol berubah
    const [paymentLink, setPaymentLink] = useState(null);

    useEffect(() => {
        if (flash?.success_gift && flash?.payment_url) {
            setPaymentLink(flash.payment_url);

            setEmailPenerima("");
            setJumlahToken("");
            setMessage("");
            setKebijakan(false);

            window.open(flash.payment_url, "_blank");
        }
    }, [flash]);

    const handleSubmit = () => {
        setProcessing(true);
        setPaymentLink(null); // Reset link lama

        router.post(
            route("gift.submit"),
            {
                email_penerima,
                jumlah_token,
                message,
                tampilkan_nama,
            },
            {
                onFinish: () => setProcessing(false),
                preserveScroll: true,
            }
        );
    };

    return (
        <div>
            <div
                className="flex fixed items-center ml-6 mt-6 p-2 px-3 bg-black rounded-full hover:scale-105 hover:shadow-black transition-all duration-150 ease-in hover:shadow-md"
                onClick={() => {
                    router.get(route("dashboard"));
                }}
            >
                <IoMdArrowRoundBack className="w-6 h-6 mr-2 text-primary" />
                <p className="font-bold text-sm text-slate-300">
                    BACK TO DASHBOARD
                </p>
            </div>
            <div className="h-screen w-full flex items-center justify-center sm:justify-center md:justify-start md:pl-[40%] bg-[url('/public/images/gift-image.png')] bg-cover bg-center">
                <FormCard className="p-8 sm:p-14 pt-12 sm:pt-8 max-h-[95vh] overflow-auto w-11/12 max-w-3xl gap-y-2">
                    <h1 className="text-3xl font-bold mb-2">DONASI</h1>
                    <p className="mb-8">Mari persiapkan semuanya</p>

                    {/* PESAN SUKSES & TOMBOL BAYAR MANUAL */}
                    {paymentLink && (
                        <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6 text-center shadow-sm animate-pulse">
                            <h3 className="text-green-800 font-bold text-lg mb-2">
                                🎉 Gift Berhasil Dibuat!
                            </h3>
                            <p className="text-green-600 mb-4 text-sm">
                                Jika halaman pembayaran tidak terbuka otomatis,
                                silakan klik tombol di bawah:
                            </p>
                            <a
                                href={paymentLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition transform hover:scale-105"
                            >
                                BAYAR SEKARANG ➔
                            </a>
                        </div>
                    )}

                    {/* ERROR MESSAGE */}
                    {errors?.message && (
                        <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
                            {errors.message}
                        </div>
                    )}

                    {/* INPUT EMAIL */}
                    <div className="flex justify-center gap-x-2 mb-3">
                        <div className="w-full">
                            <InputLabel>Email Penerima</InputLabel>
                            <InputTes
                                width="w-full"
                                value={email_penerima}
                                onChange={(e) =>
                                    setEmailPenerima(e.target.value)
                                }
                            />
                            {errors.email_penerima && (
                                <div className="text-red-500 text-xs mt-1">
                                    {errors.email_penerima}
                                </div>
                            )}
                        </div>
                        <div className="w-full">
                            <InputLabel>Jumlah Token</InputLabel>
                            <InputTes
                                type="number"
                                width="w-full"
                                value={jumlah_token}
                                onChange={(e) => setJumlahToken(e.target.value)}
                            />
                            {errors.jumlah_token && (
                                <div className="text-red-500 text-xs mt-1">
                                    {errors.jumlah_token}
                                </div>
                            )}
                        </div>
                    </div>

                    <InputLabel>Pesan Kepada Penerima</InputLabel>
                    <InputTes
                        width="w-full"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />

                    <h2 className="text-md font-bold mb-2 mt-10">
                        PUBLIKASI NAMA
                    </h2>
                    <div className="w-full md:w-[90%] border-2 p-4 rounded-xl border-primary flex gap-x-4 mb-10">
                        <Checkbox
                            className="mt-1 border-2 scale-150"
                            checked={tampilkan_nama}
                            onChange={(e) => setTampilkanNama(e.target.checked)}
                        />
                        <p>Tampilkan nama anda sebagai pengirim</p>
                    </div>

                    <div className="flex gap-x-3 mb-8">
                        <Checkbox
                            className="mt-0.75"
                            checked={kebijakan}
                            onChange={(e) => setKebijakan(e.target.checked)}
                        />
                        <p className="text-xs">
                            Saya menyetujui semua{" "}
                            <span className="font-bold">persyaratan</span> dan{" "}
                            <span className="font-bold">kebijakan privasi</span>
                        </p>
                    </div>

                    <div className="flex justify-center">
                        {/* Tombol Submit akan disable kalau Link Pembayaran sudah muncul agar user fokus bayar */}
                        <PrimaryButton
                            className="w-full flex justify-center"
                            onClick={handleSubmit}
                            disabled={!kebijakan || processing || paymentLink}
                        >
                            {processing
                                ? "MEMPROSES..."
                                : paymentLink
                                ? "SILAKAN BAYAR DI ATAS ⬆"
                                : "BUAT GIFT"}
                        </PrimaryButton>
                    </div>
                </FormCard>
            </div>
        </div>
    );
}
