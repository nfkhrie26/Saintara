import React, { useState, useMemo } from "react";
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
    createColumnHelper,
} from "@tanstack/react-table"; // CATATAN: Pastikan Anda telah menjalankan 'npm install @tanstack/react-table'
// FIX: Menggunakan path relatif hardcoded (asumsi TransaksiTable ada di components/ dan helper ada di js/Utils/)
// Jika TransaksiTable ada di resources/js/Components, maka path ke Utils adalah ../Utils/helpers
import { formatRupiah, getStatusColor } from "../Utils/helpers";

const columnHelper = createColumnHelper();

/**
 * Komponen TanStack Table untuk menampilkan data transaksi keuangan.
 * Data yang diterima sudah dipaginasi dari backend Laravel.
 */
export default function TransaksiTable({ data }) {
    const [sorting, setSorting] = useState([]);

    // Definisikan kolom untuk data transaksi
    const columns = useMemo(
        () => [
            // Kolom 1: ID Transaksi Lokal (Primary Key di database)
            columnHelper.accessor("id", {
                header: "No. ID Lokal",
                cell: (info) => info.getValue(),
            }),
            // Kolom 2: Tanggal Transaksi
            columnHelper.accessor("date", {
                header: "Tanggal",
                cell: (info) => info.getValue(),
            }),
            // Kolom 3: Deskripsi Layanan yang Dibeli
            columnHelper.accessor("description", {
                header: "Deskripsi Layanan",
                cell: (info) => info.getValue(),
            }),
            // Kolom 4: Metode Pembayaran (VA, Card, QRIS, dll.)
            columnHelper.accessor("method", {
                header: "Metode Bayar",
                cell: (info) => info.getValue(),
            }),
            // Kolom 5: Jumlah Bruto (Total yang dibayar user)
            columnHelper.accessor("amount", {
                header: "Jumlah Bruto",
                cell: (info) => (
                    <span className="font-normal text-gray-700">
                        {formatRupiah(info.getValue())}
                    </span>
                ),
                sortingFn: "alphanumeric",
            }),
            // Kolom 6: Jumlah Bersih (Pendapatan setelah dikurangi fee Midtrans)
            columnHelper.accessor("net_amount", {
                header: "Jumlah Net (Bersih)",
                cell: (info) => (
                    <span
                        className={`font-semibold ${
                            info.getValue() < 0
                                ? "text-red-600"
                                : "text-green-600"
                        }`}
                    >
                        {formatRupiah(info.getValue() ?? 0)}
                    </span>
                ),
                sortingFn: "alphanumeric",
            }),
            columnHelper.accessor("status", {
                header: "Status",
                cell: (info) => (
                    <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                            info.getValue()
                        )}`}
                    >
                        {info.getValue().toUpperCase()}
                    </span>
                ),
            }),
        ],
        []
    );

    const table = useReactTable({
        data, // Data transaksi untuk halaman saat ini
        columns,
        state: {
            sorting,
        },
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        onSortingChange: setSorting,
    });

    return (
        <div className="overflow-x-auto rounded-lg shadow-xl border border-gray-100">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer transition duration-150 ease-in-out hover:bg-gray-100"
                                    onClick={header.column.getToggleSortingHandler()}
                                >
                                    <div className="flex items-center">
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                        {{
                                            asc: " 🔼",
                                            desc: " 🔽",
                                        }[header.column.getIsSorted()] ?? null}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {table.getRowModel().rows.map((row) => (
                        <tr
                            key={row.id}
                            className="hover:bg-indigo-50/50 transition duration-100"
                        >
                            {row.getVisibleCells().map((cell) => (
                                <td
                                    key={cell.id}
                                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-800"
                                >
                                    {flexRender(
                                        cell.column.columnDef.cell,
                                        cell.getContext()
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            {data.length === 0 && (
                <div className="py-10 text-center text-gray-500 text-lg">
                    Tidak ada data transaksi yang ditemukan.
                </div>
            )}
        </div>
    );
}
