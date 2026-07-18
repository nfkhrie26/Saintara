export const formatRupiah = (number) => {
    if (number === null || number === undefined) return "Rp 0";

    // Pastikan angka adalah float
    const num = parseFloat(number);
    if (isNaN(num)) return "Rp 0";

    const absNum = Math.abs(num);
    const sign = num < 0 ? "- " : "";

    // Menggunakan Intl.NumberFormat untuk format Rupiah yang lebih akurat
    const formattedRupiah = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0, // Tidak perlu desimal
        maximumFractionDigits: 0,
    }).format(absNum);

    // Hapus simbol 'Rp' dan spasi yang didapatkan dari formatRupiah standar
    const cleanRupiah = formattedRupiah.replace("Rp", "").trim();

    return `${sign}Rp ${cleanRupiah}`;
};

export const getStatusColor = (status) => {
    // Digunakan untuk memberikan warna pada status transaksi di tabel
    switch (status) {
        case "success":
            return "bg-green-100 text-green-800"; // Berhasil/Dibayar
        case "pending":
            return "bg-yellow-100 text-yellow-800"; // Menunggu Pembayaran
        case "expired":
            return "bg-red-100 text-red-800"; // Kadaluarsa
        case "failed":
            return "bg-red-100 text-red-800"; // Gagal
        default:
            return "bg-gray-100 text-gray-800"; // Status Lain
    }
};
