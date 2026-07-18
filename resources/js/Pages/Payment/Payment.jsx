import { useState } from "react";
import axios from "axios";

export default function Payment() {
    const [loading, setLoading] = useState(false);

    const payNow = async () => {
        setLoading(true);

        const res = await axios.post("/payment/create");

        const url =
            res.data?.actions?.desktop_web_checkout_url ||
            res.data?.actions?.mobile_web_checkout_url;

        if (url) window.location.href = url;

        setLoading(false);
    };

    return (
        <div>
            <h1>Pembayaran</h1>
            <button onClick={payNow} disabled={loading}>
                {loading ? "Memproses..." : "Bayar 50.000"}
            </button>
        </div>
    );
}
