import React, { useState, useMemo } from "react";
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
    createColumnHelper,
} from "@tanstack/react-table";
import {
    PencilIcon,
    TrashIcon,
    ChevronUp,
    ChevronDown,
    ChevronsUpDown,
} from "lucide-react";

const columnHelper = createColumnHelper();
const getStatusColor = (value) => {
    switch (value) {
        case "active":
            return "bg-green-100 text-green-800";
        case "pending_payment":
            return "bg-yellow-100 text-yellow-800";
        default:
            return "bg-gray-100 text-gray-800";
    }
};

export default function PersonalUserTable({
    data,
    onEditClick,
    onDeleteClick,
}) {
    const [sorting, setSorting] = useState([]);

    const columns = useMemo(
        () => [
            columnHelper.accessor("nama_lengkap", {
                header: "Nama Lengkap",
                cell: (info) => (
                    <span className="font-medium text-gray-900">
                        {info.getValue()}
                    </span>
                ),
            }),
            columnHelper.accessor("email", {
                header: "Email",
                cell: (info) => (
                    <span className="text-gray-500">{info.getValue()}</span>
                ),
            }),
            columnHelper.accessor("kota", {
                header: "Kota",
                cell: (info) => info.getValue() || "-",
            }),
            columnHelper.accessor("negara", {
                header: "Negara",
                cell: (info) => info.getValue() || "-",
            }),
            columnHelper.accessor("status_akun", {
                header: "Status Akun",
                cell: (info) => (
                    <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                            info.getValue()
                        )}`}
                    >
                        {info.getValue() || "-"}
                    </span>
                ),
            }),
            columnHelper.accessor("balance", {
                header: "Token",
                cell: (info) => (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        {info.getValue()}
                    </span>
                ),
            }),
            columnHelper.accessor("jenis_kelamin", {
                header: "Gender",
                cell: (info) => info.getValue() || "-",
            }),
            columnHelper.display({
                id: "actions",
                header: "Aksi",
                cell: ({ row }) => (
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEditClick(row.original)}
                            className="p-1.5 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100 transition"
                        >
                            <PencilIcon className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => onDeleteClick(row.original)}
                            className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100 transition"
                        >
                            <TrashIcon className="w-4 h-4" />
                        </button>
                    </div>
                ),
            }),
        ],
        [onEditClick, onDeleteClick]
    );

    const table = useReactTable({
        data,
        columns,
        state: { sorting },
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        onSortingChange: setSorting,
        manualPagination: true,
    });

    return (
        <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                            <th
                                key={header.id}
                                className="px-6 py-3 cursor-pointer group hover:bg-gray-100 transition-colors"
                                onClick={header.column.getToggleSortingHandler()}
                            >
                                <div className="flex items-center select-none">
                                    {flexRender(
                                        header.column.columnDef.header,
                                        header.getContext()
                                    )}
                                    <span className="ml-2">
                                        {{
                                            asc: (
                                                <ChevronUp className="w-4 h-4 text-yellow-600" />
                                            ),
                                            desc: (
                                                <ChevronDown className="w-4 h-4 text-yellow-600" />
                                            ),
                                        }[header.column.getIsSorted()] ?? (
                                            <ChevronsUpDown className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        )}
                                    </span>
                                </div>
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>
            <tbody className="divide-y divide-gray-100">
                {table.getRowModel().rows.map((row) => (
                    <tr
                        key={row.id}
                        className="hover:bg-gray-50 transition-colors"
                    >
                        {row.getVisibleCells().map((cell) => (
                            <td key={cell.id} className="px-6 py-4">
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
    );
}
