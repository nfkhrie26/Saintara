import React, { useEffect } from "react";
import PrimaryButton from "@/Components/PrimaryButton"; // FIX: Menggunakan path alias yang lebih andal

// Tentukan URL Snap JS berdasarkan lingkungan (Production atau Sandbox)
// Asumsi VITE_APP_ENV sudah diatur di .env (sandbox/production)
const isProduction = import.meta.env.VITE_APP_ENV === "production";

const SNAP_JS_URL = isProduction
    ? "https://app.midtrans.com/snap/snap.js"
    : "https://app.sandbox.midtrans.com/snap/snap.js";

export default function MidtransPaymentButton({
    snapToken,
    onPaymentSuccess,
    onPaymentClosed,
}) {
    // Efek ini akan dijalankan sekali untuk memastikan script Midtrans Snap sudah terload
    useEffect(() => {
        // Hanya inject script jika belum ada di DOM
        if (!document.querySelector(`script[src="${SNAP_JS_URL}"]`)) {
            const script = document.createElement("script");
            script.src = SNAP_JS_URL;

            // CLIENT KEY HARUS SESUAI DENGAN LINGKUNGAN
            const clientKey = isProduction
                ? import.meta.env.VITE_MIDTRANS_CLIENT_KEY_PROD
                : import.meta.env.VITE_MIDTRANS_CLIENT_KEY_SANDBOX;

            if (clientKey) {
                script.setAttribute("data-client-key", clientKey);
                script.async = true;
                document.body.appendChild(script);

                script.onload = () => {
                    console.log("Midtrans Snap JS loaded successfully.");
                };

                script.onerror = () => {
                    console.error(
                        "Failed to load Midtrans Snap JS. Check your Client Key and URL."
                    );
                };
            } else {
                console.error(
                    "Midtrans Client Key tidak ditemukan. Cek konfigurasi ENV."
                );
            }
        }
    }, []);

    const handlePayClick = () => {
        if (!snapToken) {
            console.error("Snap Token belum tersedia.");
            return;
        }

        // Memanggil widget pembayaran Midtrans (pop-up)
        if (window.snap) {
            window.snap.pay(snapToken, {
                onSuccess: function (result) {
                    // PENTING: Konfirmasi status akhir HARUS di Webhook, bukan di sini.
                    onPaymentSuccess(result);
                },
                onPending: function (result) {
                    onPaymentSuccess(result);
                },
                onError: function (result) {
                    onPaymentSuccess(result);
                },
                onClose: function () {
                    console.log(
                        "Pop-up pembayaran ditutup tanpa menyelesaikan transaksi"
                    );
                    onPaymentClosed();
                },
            });
        } else {
            console.error(
                "Midtrans Snap Library belum dimuat. Coba refresh halaman."
            );
            onPaymentClosed();
        }
    };

    return (
        <PrimaryButton
            onClick={handlePayClick}
            // Non-aktifkan tombol jika token belum ada atau Snap JS belum dimuat
            disabled={!snapToken || !window.snap}
            className="w-full justify-center bg-green-600 hover:bg-green-700 transition duration-150"
        >
            {snapToken ? "Bayar Sekarang (Midtrans Snap)" : "Tunggu Token..."}
        </PrimaryButton>
    );
}
