import React from "react";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import MobileMenu from "@/Layouts/MobileMenu";

export default function BaseLayout({ children }) {
    return (
        <div>
            <div className="hidden md:block h-full w-full shadow-md mb-4">
                Saintara
            </div>
            <div>
                <MobileMenu></MobileMenu>
            </div>
            <main>{children}</main>
        </div>
    );
}
