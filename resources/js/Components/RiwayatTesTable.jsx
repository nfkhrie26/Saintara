import React, { useState, useMemo } from "react";
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
    createColumnHelper,
} from "@tanstack/react-table";

// 1. Import Tombol
import { PencilIcon, TrashIcon } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

const columnHelper = createColumnHelper();

export default function RiwayatTesTable({ data, onEditClick, onDeleteClick }) {
    const [sorting, setSorting] = useState([]);

    const columns = useMemo(
        () => [
            columnHelper.accessor("nama_lengkap", {
                header: "Nama Lengkap",
                cell: (info) => info.getValue(),
            }),
            columnHelper.accessor("nama_panggilan", {
                header: "Nama Panggilan",
                cell: (info) => info.getValue(),
            }),
            columnHelper.accessor("tanggal_lahir", {
                header: "Tanggal Lahir",
                cell: (info) => info.getValue(),
            }),
            columnHelper.accessor("golongan_darah", {
                header: "Golongan Darah",
                cell: (info) => info.getValue(),
            }),
        ],
        [onEditClick]
    );

    const table = useReactTable({
        data,
        columns,

        // State untuk sorting
        state: {
            sorting,
        },

        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),

        onSortingChange: setSorting,
    });

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                                    onClick={header.column.getToggleSortingHandler()}
                                >
                                    {flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                                    {{
                                        asc: " 🔼",
                                        desc: " 🔽",
                                    }[header.column.getIsSorted()] ?? null}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {table.getRowModel().rows.map((row) => (
                        <tr key={row.id} className="hover:bg-gray-50">
                            {row.getVisibleCells().map((cell) => (
                                <td
                                    key={cell.id}
                                    className="px-6 py-4 whitespace-rap text-sm text-gray-700"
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
        </div>
    );
}
