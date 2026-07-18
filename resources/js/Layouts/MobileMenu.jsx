import React, { useEffect, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import { router } from "@inertiajs/react";

export default function MobileMenu({}) {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };

        const handleRouteChange = () => {
            setIsOpen(false);
        };
        router.on("start", handleRouteChange);
        return () => {
            router.off("start", handleRouteChange);
        };
    }, []);

    return (
        <div className="md:hidden" ref={menuRef}>
            <nav className="bg-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href="/">
                                <span className="font-bold">Saintara</span>
                            </Link>
                        </div>

                        <div className=" flex items-center">
                            <button
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-300 focus:outline-none focus:bg-gray-100 focus:text-gray-500 transition duration-150 ease-in-out"
                                onClick={() => setIsOpen((prev) => !prev)}
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !isOpen ? "inline-flex" : "hidden"
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            isOpen ? "inline-flex" : "hidden"
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* dropdown */}
                {isOpen && (
                    <div className="md:hidden">
                        <div className="pt-2 pb-3 space-y-2 text-base font-medium text-black">
                            <Link href="/" className="block px-4 py-2 ">
                                Home
                            </Link>
                            <Link href="/" className="block px-4 py-2 ">
                                About
                            </Link>
                            <Link href="/" className="block px-4 py-2 ">
                                Type of Personality
                            </Link>
                            <Link href="/" className="block px-4 py-2 ">
                                Product
                            </Link>
                            <Link href="/" className="block px-4 py-2 ">
                                Help Center
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </div>
    );
}
