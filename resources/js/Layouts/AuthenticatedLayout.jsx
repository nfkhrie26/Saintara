import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import NavLink from "@/Components/NavLink";
import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import { Link, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import {
    ChevronLeft,
    ChevronRight,
    LogOut,
    Grid2X2,
    UserCog,
    Users,
    BookOpen,
    User,
    Banknote,
    CalendarDays,
} from "lucide-react";

export default function AuthenticatedLayout({ header, children }) {
    const userFromDb = usePage().props.auth.user;

    // --- FITUR DEBUG: Override Role ---
    const [currentUserRole, setCurrentUserRole] = useState(userFromDb.role);

    useEffect(() => {
        setCurrentUserRole(userFromDb.role);
    }, [userFromDb.role]);
    // ----------------------------------

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    // State untuk sidebar (localStorage)
    const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
        if (typeof window !== "undefined") {
            const savedState = localStorage.getItem("sidebar_open");
            return savedState !== "false";
        }
        return true;
    });

    useEffect(() => {
        if (typeof window !== "undefined") {
            localStorage.setItem("sidebar_open", isSidebarOpen);
        }
    }, [isSidebarOpen]);

    const sidebarItemClasses =
        "flex justify-between items-center w-full px-4 py-2 rounded text-left text-sm font-medium transition-colors";
    const sidebarItemInactive = "text-gray-700 hover:bg-gray-100";
    const sidebarItemActive = "bg-primary text-black";

    return (
        <div className="min-h-screen bg-gray-50">
            {/* ================= NAVBAR ================= */}
            <nav className="border-b border-gray-100 bg-white sticky top-0 z-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center">
                                <Link href="/">
                                    <ApplicationLogo className="block h-9 w-auto fill-current" />
                                </Link>
                            </div>
                            {/* Desktop Nav Links (Hanya Dashboard di Topbar) */}
                            <div className="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex">
                                <Link
                                    href={route("dashboard")}
                                    className={
                                        "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium leading-5 transition duration-150 ease-in-out focus:outline-none " +
                                        (route().current("dashboard")
                                            ? "border-indigo-500 text-gray-900 focus:border-indigo-700"
                                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 focus:text-gray-700 focus:border-gray-300")
                                    }
                                >
                                    Dashboard
                                </Link>
                            </div>
                        </div>

                        {/* Desktop User Dropdown */}
                        <div className="hidden sm:ms-6 sm:flex sm:items-center">
                            <div className="relative ms-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-md">
                                            <button
                                                type="button"
                                                className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium leading-4 text-gray-500 transition duration-150 ease-in-out hover:text-gray-700 focus:outline-none"
                                            >
                                                {userFromDb.nama_lengkap}
                                                <span className="ml-1 font-bold text-indigo-600 uppercase">
                                                    ({currentUserRole})
                                                </span>
                                                <svg
                                                    className="-me-0.5 ms-2 h-4 w-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>
                                    <Dropdown.Content>
                                        <Dropdown.Link
                                            href={route("profile.edit")}
                                        >
                                            Profile
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route("logout")}
                                            method="post"
                                            as="button"
                                        >
                                            Log Out
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Mobile Hamburger Button */}
                        <div className="-me-2 flex items-center sm:hidden">
                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState
                                    )
                                }
                                className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 transition duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-500 focus:bg-gray-100 focus:text-gray-500 focus:outline-none"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? "inline-flex"
                                                : "hidden"
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? "inline-flex"
                                                : "hidden"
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

                {/* ================= MOBILE MENU (UPDATED) ================= */}
                <div
                    className={
                        (showingNavigationDropdown ? "block" : "hidden") +
                        " sm:hidden bg-white border-b border-gray-200 shadow-lg absolute w-full z-50 top-16 left-0 max-h-[90vh] overflow-y-auto"
                    }
                >
                    {/* User Info Section */}
                    <div className="border-b border-gray-200 bg-gray-50 pb-4 pt-4">
                        <div className="px-4 flex items-center gap-3">
                            <div className="bg-indigo-100 p-2 rounded-full">
                                <User className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                                <div className="text-base font-bold text-gray-800">
                                    {userFromDb.nama_lengkap}
                                </div>
                                <div className="text-sm font-medium text-gray-500">
                                    {userFromDb.email}
                                </div>
                                <div className="text-xs font-bold text-indigo-600 uppercase mt-0.5">
                                    {currentUserRole.replace("_", " ")}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Menu List */}
                    <div className="space-y-1 py-2 px-2">
                        {/* 1. DASHBOARD */}
                        <ResponsiveNavLink
                            href={route("dashboard")}
                            active={route().current("dashboard")}
                        >
                            <div className="flex items-center gap-3">
                                <Grid2X2 className="w-5 h-5" />
                                Dashboard
                            </div>
                        </ResponsiveNavLink>

                        {/* 2. SUPER ADMIN MENUS */}
                        {currentUserRole === "super_admin" && (
                            <>
                                <ResponsiveNavLink
                                    href={route("users.index")}
                                    active={route().current("users.index")}
                                >
                                    <div className="flex items-center gap-3">
                                        <UserCog className="w-5 h-5" />
                                        Manage Users
                                    </div>
                                </ResponsiveNavLink>

                                <ResponsiveNavLink
                                    href={route("keuangan.index")}
                                    active={route().current("keuangan.index")}
                                >
                                    <div className="flex items-center gap-3">
                                        <Banknote className="w-5 h-5" />
                                        Keuangan
                                    </div>
                                </ResponsiveNavLink>

                                <ResponsiveNavLink
                                    href={route("agendas.index")}
                                    active={route().current("agendas.index")}
                                >
                                    <div className="flex items-center gap-3">
                                        <CalendarDays className="w-5 h-5" />
                                        Agenda
                                    </div>
                                </ResponsiveNavLink>
                            </>
                        )}

                        {/* 3. Manage Hasil (Super Admin & Admin) */}
                        {["super_admin", "admin"].includes(currentUserRole) && (
                            <ResponsiveNavLink
                                href={route("peserta.hasil")}
                                active={route().current("peserta.hasil")}
                            >
                                <div className="flex items-center gap-3">
                                    <BookOpen className="w-5 h-5" />
                                    Manage Hasil
                                </div>
                            </ResponsiveNavLink>
                        )}

                        {/* 4. MANAGE PESERTA (Admin Instansi) */}
                        {currentUserRole === "admin" && (
                            <ResponsiveNavLink
                                href={route("peserta.peserta")}
                                active={route().current("peserta.peserta")}
                            >
                                <div className="flex items-center gap-3">
                                    <Users className="w-5 h-5" />
                                    Manage Peserta
                                </div>
                            </ResponsiveNavLink>
                        )}

                        {/* DIVIDER */}
                        <div className="border-t border-gray-200 my-2"></div>

                        {/* 5. PROFILE & LOGOUT */}
                        <ResponsiveNavLink
                            href={route("profile.edit")}
                            active={route().current("profile.edit")}
                        >
                            <div className="flex items-center gap-3">
                                <User className="w-5 h-5" />
                                Profile
                            </div>
                        </ResponsiveNavLink>

                        <ResponsiveNavLink
                            method="post"
                            href={route("logout")}
                            as="button"
                            className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                            <div className="flex items-center gap-3">
                                <LogOut className="w-5 h-5" />
                                Log Out
                            </div>
                        </ResponsiveNavLink>
                    </div>
                </div>
            </nav>

            {/* ================= MAIN LAYOUT ================= */}
            <div className="flex relative">
                {/* SIDEBAR (DESKTOP) - TIDAK DIUBAH */}
                <aside
                    className={`hidden md:block bg-white shadow-md h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto transition-all duration-300 ease-in-out ${
                        isSidebarOpen ? "w-64" : "w-0"
                    }`}
                >
                    <div className={`py-4 px-6 ${!isSidebarOpen && "hidden"}`}>
                        <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-4">
                            Main Menu
                        </h3>
                        <ul className="space-y-1">
                            {/* ... (KODE SIDEBAR DESKTOP TIDAK DIUBAH) ... */}
                            <li>
                                <Link
                                    href={route("dashboard")}
                                    className={`${sidebarItemClasses} ${
                                        route().current("dashboard")
                                            ? sidebarItemActive
                                            : sidebarItemInactive
                                    }`}
                                >
                                    <span className="flex items-center">
                                        <Grid2X2 className="w-5 h-5 me-3" />
                                        Dashboard
                                    </span>
                                </Link>
                            </li>
                            {/*SIDEBAR PERSONAL*/}
                            {currentUserRole === "personal" && (
                                <>
                                    <li>
                                        <Link
                                            href={route(
                                                "personal.pengirim.gift.history"
                                            )}
                                            className={`${sidebarItemClasses} ${
                                                route().current("personal.pengirim.gift.history") ||
                                                route().current("personal.penerima.gift.history")
                                                    ? sidebarItemActive
                                                    : sidebarItemInactive
                                            }`}
                                        >
                                            <span className="flex items-center">
                                                <UserCog className="w-5 h-5 me-3" />
                                                Riwayat Gift
                                            </span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={route("personal.tes.history")}
                                            className={`${sidebarItemClasses} ${
                                                route().current(
                                                    "personal.tes.history"
                                                )
                                                    ? sidebarItemActive
                                                    : sidebarItemInactive
                                            }`}
                                        >
                                            <span className="flex items-center">
                                                <UserCog className="w-5 h-5 me-3" />
                                                Riwayat Tes
                                            </span>
                                        </Link>
                                    </li>
                                </>
                            )}

                            {currentUserRole === "super_admin" && (
                                <>
                                    <li>
                                        <Link
                                            href={route("users.index")}
                                            className={`${sidebarItemClasses} ${
                                                route().current("users.index")
                                                    ? sidebarItemActive
                                                    : sidebarItemInactive
                                            }`}
                                        >
                                            <span className="flex items-center">
                                                <UserCog className="w-5 h-5 me-3" />
                                                Manage Users
                                            </span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={route("keuangan.index")}
                                            className={`${sidebarItemClasses} ${
                                                route().current(
                                                    "keuangan.index"
                                                )
                                                    ? sidebarItemActive
                                                    : sidebarItemInactive
                                            }`}
                                        >
                                            <span className="flex items-center">
                                                <Banknote className="w-5 h-5 me-3" />
                                                Keuangan
                                            </span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={route("agendas.index")}
                                            className={`${sidebarItemClasses} ${
                                                route().current("agendas.index")
                                                    ? sidebarItemActive
                                                    : sidebarItemInactive
                                            }`}
                                        >
                                            <span className="flex items-center">
                                                <CalendarDays className="w-5 h-5 me-3" />
                                                Agenda
                                            </span>
                                        </Link>
                                    </li>
                                </>
                            )}

                            {["super_admin", "admin"].includes(
                                currentUserRole
                            ) && (
                                <li>
                                    <Link
                                        href={route("peserta.hasil")}
                                        className={`${sidebarItemClasses} ${
                                            route().current("peserta.hasil")
                                                ? sidebarItemActive
                                                : sidebarItemInactive
                                        }`}
                                    >
                                        <span className="flex items-center">
                                            <BookOpen className="w-5 h-5 me-3" />
                                            Manage Hasil
                                        </span>
                                    </Link>
                                </li>
                            )}

                            {currentUserRole === "admin" && (
                                <li>
                                    <Link
                                        href={route("peserta.peserta")}
                                        className={`${sidebarItemClasses} ${
                                            route().current("peserta.peserta")
                                                ? sidebarItemActive
                                                : sidebarItemInactive
                                        }`}
                                    >
                                        <span className="flex items-center">
                                            <Users className="w-5 h-5 me-3" />
                                            Manage Peserta
                                        </span>
                                    </Link>
                                </li>
                            )}

                            <li className="!mt-6 pt-4 border-t border-gray-100">
                                <Link
                                    href={route("profile.edit")}
                                    className={`${sidebarItemClasses} ${
                                        route().current("profile.edit")
                                            ? sidebarItemActive
                                            : sidebarItemInactive
                                    }`}
                                >
                                    <span className="flex items-center">
                                        <User className="w-5 h-5 me-3" />
                                        Profile
                                    </span>
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href={route("logout")}
                                    method="post"
                                    as="button"
                                    className={`${sidebarItemClasses} text-red-600 hover:bg-red-50`}
                                >
                                    <span className="flex items-center">
                                        <LogOut className="w-5 h-5 me-3" />
                                        Log Out
                                    </span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </aside>

                {/* TOGGLE BUTTON */}
                <div
                    className="hidden md:block absolute top-12 -translate-y-1/2 z-10 transition-all duration-300 ease-in-out"
                    style={{
                        left: isSidebarOpen ? "16rem" : "0rem",
                        transform: "translateX(-50%)",
                    }}
                >
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className={`bg-white border border-gray-200 shadow-md rounded-full text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300 flex items-center justify-center ${
                            isSidebarOpen
                                ? "w-8 h-8"
                                : "w-10 h-10 translate-x-4"
                        }`}
                    >
                        {isSidebarOpen ? (
                            <ChevronLeft className="w-5 h-5" />
                        ) : (
                            <ChevronRight className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* CONTENT */}
                <div className="flex-1 overflow-x-hidden p-6">
                    {header && (
                        <header className="bg-white shadow rounded-lg mb-6">
                            <div className="px-4 py-6 sm:px-6 lg:px-8">
                                {header}
                            </div>
                        </header>
                    )}
                    <main>{children}</main>
                </div>
            </div>

            {/* ================================================================== */}
            {/* WIDGET DEBUG: SWITCH ROLE (HAPUS INI SAAT PRODUCTION!!) */}
            {/* <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-2xl border-2 border-indigo-500 z-50 flex flex-col gap-2 w-48 animate-bounce-in">
                <div className="flex justify-between items-center border-b pb-2 mb-2">
                    <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                        Dev Mode: Role
                    </p>
                    <span className="text-[9px] bg-red-100 text-red-600 px-1 rounded">
                        HAPUS NANTI
                    </span>
                </div>

                <button
                    onClick={() => setCurrentUserRole("super_admin")}
                    className={`text-left px-3 py-2 text-xs rounded-md border transition-colors ${
                        currentUserRole === "super_admin"
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                            : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                    }`}
                >
                    👮‍♂️ Super Admin
                </button>

                <button
                    onClick={() => setCurrentUserRole("admin")}
                    className={`text-left px-3 py-2 text-xs rounded-md border transition-colors ${
                        currentUserRole === "admin"
                            ? "bg-green-600 text-white border-green-600 shadow-md"
                            : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                    }`}
                >
                    🏢 Admin Instansi
                </button>

                <button
                    onClick={() => setCurrentUserRole("personal")}
                    className={`text-left px-3 py-2 text-xs rounded-md border transition-colors ${
                        currentUserRole === "personal"
                            ? "bg-gray-600 text-white border-gray-600 shadow-md"
                            : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                    }`}
                >
                    👤 Personal User
                </button>

                <div className="mt-2 pt-2 border-t text-[9px] text-gray-400 text-center leading-tight">
                    Widget ini hanya mengubah tampilan menu. Akses backend tetap
                    sesuai login asli.
                </div>
            </div> */}
        </div>
    );
}
