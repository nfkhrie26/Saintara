import React from "react";
import { Link } from "@inertiajs/react";

// Komponen ini menerima prop 'links' yang dikirim oleh pagination Laravel
export default function Pagination({ links = [] }) {
    // Jika tidak ada link, jangan tampilkan apa-apa
    if (links.length === 0) {
        return null;
    }

    return (
        <div className="mt-4">
            <div className="flex flex-wrap -mb-1">
                {links.map((link, index) => {
                    if (link.url === null) {
                        return (
                            <div
                                key={index}
                                className="mr-1 mb-1 px-4 py-3 text-sm leading-4 text-gray-400 border rounded"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        );
                    }

                    // 2. Render link yang aktif (halaman saat ini)
                    if (link.active) {
                        return (
                            <div
                                key={index}
                                className="mr-1 mb-1 px-4 py-3 text-sm leading-4 border rounded bg-primary text-white"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        );
                    }

                    // 3. Render link biasa (Inertia Link)
                    return (
                        <Link
                            key={index}
                            href={link.url}
                            className="mr-1 mb-1 px-4 py-3 text-sm leading-4 border rounded hover:bg-white focus:border-indigo-500 focus:text-indigo-500"
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                })}
            </div>
        </div>
    );
}
