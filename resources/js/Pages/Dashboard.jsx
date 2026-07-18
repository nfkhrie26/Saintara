import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, usePage, Link, router } from "@inertiajs/react";
import { useState, useEffect } from "react";
import {
    Activity,
    Banknote,
    Brain,
    BookOpen,
    Heart,
    Layers,
    Smile,
    Star,
    Target,
    Zap,
    Users,
    Building2,
    Calendar,
    TrendingUp,
    ChevronRight,
    CreditCard,
    CheckCircle2,
    Mail,
    MapPin,
    Clock,
    Gift,
    ShoppingBag,
} from "lucide-react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
import PrimaryButton from "@/Components/PrimaryButton";
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export default function Dashboard({ auth }) {
    // 1. Ambil data yang dikirim dari DashboardController
    const { userRole, errors, dashboardData = {}, flash } = usePage().props;

    const [showFlash, setShowFlash] = useState(false);

    useEffect(() => {
        if (flash?.status) {
            setShowFlash(true);

            const timer = setTimeout(() => {
                setShowFlash(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    const handleStartTes = () => {
        router.visit(route("tes.generate-personal"));
    };

    const handleStartGift = () => {
        router.get(route("GiftForm"));
    };

    const handlePurchaseToken = () => {
        router.post(route("token.purchase"));
    };
    const nineCharacters = [
        {
            title: "Pemikir Introvert",
            icon: Brain,
            color: "text-blue-600 bg-blue-50 border-blue-200",
            desc: "Analitis, mendalam, dan fokus pada ide-ide kompleks.",
        },
        {
            title: "Pemikir Extrovert",
            icon: Zap,
            color: "text-yellow-600 bg-yellow-50 border-yellow-200",
            desc: "Cepat, inovatif, dan suka bertukar gagasan.",
        },
        {
            title: "Pengamat Introvert",
            icon: BookOpen,
            color: "text-indigo-600 bg-indigo-50 border-indigo-200",
            desc: "Teliti, detail, dan menyukai data akurat.",
        },
        {
            title: "Pengamat Extrovert",
            icon: Target,
            color: "text-red-600 bg-red-50 border-red-200",
            desc: "Realistis, praktis, dan berorientasi pada hasil.",
        },
        {
            title: "Perasa Introvert",
            icon: Heart,
            color: "text-pink-600 bg-pink-50 border-pink-200",
            desc: "Empatik, sensitif, dan menjunjung tinggi harmoni.",
        },
        {
            title: "Perasa Extrovert",
            icon: Star,
            color: "text-orange-600 bg-orange-50 border-orange-200",
            desc: "Ramah, ekspresif, dan pembangun suasana.",
        },
        {
            title: "Pemimpi Introvert",
            icon: Layers,
            color: "text-purple-600 bg-purple-50 border-purple-200",
            desc: "Imajinatif, visioner, dan kaya akan dunia batin.",
        },
        {
            title: "Pemimpi Extrovert",
            icon: Smile,
            color: "text-green-600 bg-green-50 border-green-200",
            desc: "Optimis, kreatif, dan melihat peluang besar.",
        },
        {
            title: "Penggerak",
            icon: Activity,
            color: "text-cyan-600 bg-cyan-50 border-cyan-200",
            desc: "Energik, tegas, dan suka mengambil inisiatif.",
        },
    ];

    const cardDesign =
        "bg-white p-6 rounded-2xl shadow-sm border border-primary flex items-center justify-between hover:shadow-md hover:scale-105 transition-all duration-300 group";

    const distributionData = {
        labels: ["Laki-laki", "Perempuan"],
        datasets: [
            {
                data: [
                    dashboardData?.total_laki || 0,
                    dashboardData?.total_perempuan || 0,
                ],
                backgroundColor: [
                    "rgba(59, 130, 246, 1)", // Blue
                    "rgba(236, 72, 153, 1)", // Pink
                ],
                borderWidth: 0,
                hoverOffset: 4,
            },
        ],
    };

    const distributionOptions = {
        plugins: {
            legend: { display: false },
        },
        cutout: "75%",
        maintainAspectRatio: false,
    };

    // 2. Data Chart Penjualan (Line) - Update ke 12 Bulan
    const salesData = {
        labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "Mei",
            "Jun",
            "Jul",
            "Agu",
            "Sep",
            "Okt",
            "Nov",
            "Des",
        ],
        datasets: [
            {
                label: "Penjualan",
                // Data real dari backend (array 12 bulan)
                data: dashboardData?.penjualan || Array(12).fill(0),
                borderColor: "#4F46E5", // Indigo-600
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, "rgba(79, 70, 229, 0.2)");
                    gradient.addColorStop(1, "rgba(79, 70, 229, 0)");
                    return gradient;
                },
                tension: 0.4,
                fill: true,
                pointBackgroundColor: "#ffffff",
                pointBorderColor: "#4F46E5",
                pointBorderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 6,
            },
        ],
    };

    const salesOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: "#1F2937",
                padding: 12,
                titleFont: { size: 13 },
                bodyFont: { size: 12 },
                displayColors: false,
                callbacks: {
                    // Format Rupiah di Tooltip Chart
                    label: (context) => {
                        return new Intl.NumberFormat("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            minimumFractionDigits: 0,
                        }).format(context.raw);
                    },
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { borderDash: [4, 4], color: "#F3F4F6" },
                ticks: {
                    font: { size: 10 },
                    color: "#9CA3AF",
                    callback: (value) => {
                        if (value >= 1000000) return value / 1000000 + "jt";
                        if (value >= 1000) return value / 1000 + "rb";
                        return value;
                    },
                },
            },
            x: {
                grid: { display: false },
                ticks: { font: { size: 10 }, color: "#9CA3AF" },
            },
        },
        maintainAspectRatio: false,
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {console.log(usePage().props.auth)}
                    {errors?.message && (
                        <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                            {errors.message}
                        </div>
                    )}
                    {showFlash && flash.status && (
                        <div
                            className="bg-green-100 border-l-4 rounded-lg border-green-500 text-green-700 p-4 mb-4"
                            role="alert"
                        >
                            <p className="font-bold">Berhasil!</p>
                            <p>{flash.status}</p>
                        </div>
                    )}
                    {showFlash && flash.errors && flash.errors.db && (
                        <div className="bg-red-100 border-l-4 rounded-lg border-red-500 text-red-700 p-4 mb-4">
                            <p className="font-bold">Gagal!</p>
                            <p>{flash.errors.db}</p>
                        </div>
                    )}

                    {/* ================================================== */}
                    {/* TAMPILAN 1: SUPER ADMIN */}
                    {/* ================================================== */}
                    {userRole === "super_admin" && (
                        <div className="space-y-8 font-sans text-gray-800">
                            {/* --- HEADER SIMPLE (Opsional, biar makin mirip admin) --- */}
                            <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-2">
                                <div>
                                    <h1 className="text-3xl font-black tracking-tight text-gray-900">
                                        Super Dashboard{" "}
                                        <span className="text-yellow-500">
                                            .
                                        </span>
                                    </h1>
                                    <p className="text-gray-500 font-medium mt-1">
                                        Overview statistik platform secara
                                        realtime.
                                    </p>
                                </div>
                                <div className="px-4 py-2 bg-yellow-50 text-yellow-700 rounded-full text-xs font-bold uppercase tracking-wider border border-yellow-200">
                                    Mode: Super Admin
                                </div>
                            </div>

                            {/* --- SECTION 1: KARTU STATISTIK (Gaya Admin - Yellow Dominance) --- */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Card 1: Total Peserta (Yellow Gradient) */}
                                <div className="bg-gradient-to-br from-yellow-50 via-yellow-100 to-white rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.02] duration-300 transition-all p-8 border-b-4 border-yellow-400 relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <p className="text-yellow-600 text-xs font-black uppercase tracking-widest mb-1">
                                            Total Peserta
                                        </p>
                                        <div className="flex items-baseline gap-2 mt-1">
                                            <span className="text-5xl font-black text-gray-900 tracking-tighter">
                                                {(dashboardData?.total_personal ||
                                                    0) +
                                                    (dashboardData?.total_admin ||
                                                        0)}
                                            </span>
                                            <span className="text-sm font-bold text-gray-400">
                                                User
                                            </span>
                                        </div>

                                        {/* Badge Kecil */}
                                        <div className="flex items-center mt-4 w-fit px-3 py-1 rounded-full bg-white/60 border border-yellow-200 backdrop-blur-sm">
                                            <TrendingUp
                                                size={14}
                                                className="text-yellow-600 mr-2"
                                            />
                                            <span className="text-xs font-bold text-gray-600">
                                                Terdaftar
                                            </span>
                                        </div>
                                    </div>
                                    {/* Icon Absolute - Besar & Pudar */}
                                    <Users className="absolute -right-2 -top-2 w-24 h-24 text-yellow-300/40 group-hover:text-yellow-400/50 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500" />
                                </div>

                                {/* Card 2: Total Instansi (Amber/Gold Gradient - Sedikit lebih gelap biar variatif tapi tetap kuning) */}
                                <div className="bg-gradient-to-br from-amber-50 via-amber-100 to-white rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.02] duration-300 transition-all p-8 border-b-4 border-amber-500 relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <p className="text-amber-600 text-xs font-black uppercase tracking-widest mb-1">
                                            Total Instansi
                                        </p>
                                        <div className="flex items-baseline gap-2 mt-1">
                                            <span className="text-5xl font-black text-gray-900 tracking-tighter">
                                                {dashboardData?.total_admin ||
                                                    0}
                                            </span>
                                            <span className="text-sm font-bold text-gray-400">
                                                Partner
                                            </span>
                                        </div>

                                        <div className="flex items-center mt-4 w-fit px-3 py-1 rounded-full bg-white/60 border border-amber-200 backdrop-blur-sm">
                                            <Building2
                                                size={14}
                                                className="text-amber-600 mr-2"
                                            />
                                            <span className="text-xs font-bold text-gray-600">
                                                Aktif
                                            </span>
                                        </div>
                                    </div>
                                    <Building2 className="absolute -right-2 -top-2 w-24 h-24 text-amber-300/40 group-hover:text-amber-400/50 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500" />
                                </div>

                                {/* Card 3: Total Agenda (Orange/Yellow Gradient) */}
                                <div className="bg-gradient-to-br from-orange-50 via-orange-100 to-white rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.02] duration-300 transition-all p-8 border-b-4 border-orange-400 relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <p className="text-orange-600 text-xs font-black uppercase tracking-widest mb-1">
                                            Total Agenda
                                        </p>
                                        <div className="flex items-baseline gap-2 mt-1">
                                            <span className="text-5xl font-black text-gray-900 tracking-tighter">
                                                {dashboardData?.total_agenda ||
                                                    0}
                                            </span>
                                            <span className="text-sm font-bold text-gray-400">
                                                Event
                                            </span>
                                        </div>

                                        <div className="flex items-center mt-4 w-fit px-3 py-1 rounded-full bg-white/60 border border-orange-200 backdrop-blur-sm">
                                            <Calendar
                                                size={14}
                                                className="text-orange-600 mr-2"
                                            />
                                            <span className="text-xs font-bold text-gray-600">
                                                Terjadwal
                                            </span>
                                        </div>
                                    </div>
                                    <Activity className="absolute -right-2 -top-2 w-24 h-24 text-orange-300/40 group-hover:text-orange-400/50 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500" />
                                </div>
                            </div>

                            {/* --- SECTION 2: GRAFIK & CHART (Minimalist Container) --- */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Chart Penjualan (Lebar 2/3) */}
                                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border-2 border-dashed border-gray-100 hover:border-yellow-300 transition-colors duration-500 group">
                                    <div className="flex justify-between items-center mb-8">
                                        <div>
                                            <h4 className="text-xl font-black text-gray-900 flex items-center gap-2">
                                                Statistik Penjualan
                                            </h4>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">
                                                Revenue Stream
                                            </p>
                                        </div>
                                        <select className="text-xs bg-yellow-50 border border-yellow-200 rounded-full text-yellow-800 font-bold py-2 px-4 cursor-pointer focus:ring-2 focus:ring-yellow-400 outline-none hover:bg-yellow-100 transition-colors">
                                            <option>Tahun Ini</option>
                                        </select>
                                    </div>
                                    <div className="h-72 w-full relative">
                                        <Line
                                            data={salesData}
                                            options={salesOptions}
                                        />
                                    </div>
                                </div>

                                {/* Chart Distribusi (Lebar 1/3) */}
                                <div className="bg-white p-8 rounded-3xl shadow-sm border-2 border-dashed border-gray-100 hover:border-yellow-300 transition-colors duration-500 flex flex-col justify-between">
                                    <div>
                                        <h4 className="text-xl font-black text-gray-900">
                                            Distribusi Gender User
                                        </h4>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-1 mb-6">
                                            Persentase Gender Pengguna
                                        </p>
                                    </div>

                                    <div className="flex-grow relative flex items-center justify-center min-h-[220px]">
                                        <Doughnut
                                            data={distributionData}
                                            options={distributionOptions}
                                        />
                                        {/* Teks Tengah Donat - Modern Font */}
                                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                            <span className="text-4xl font-black text-gray-900 tracking-tighter">
                                                {(dashboardData?.total_personal ||
                                                    0) +
                                                    (dashboardData?.total_admin ||
                                                        0)}
                                            </span>
                                            <span className="text-[10px] text-gray-400 uppercase font-bold tracking-[0.2em]">
                                                TOTAL
                                            </span>
                                        </div>
                                    </div>

                                    {/* Custom Legend - Clean List */}
                                    <div className="mt-8 space-y-4">
                                        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 group-hover:bg-yellow-50/50 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <span className="w-3 h-3 rounded-full bg-pink-500 ring-2 ring-pink-200"></span>
                                                <span className="text-gray-600 font-bold text-sm">
                                                    Perempuan
                                                </span>
                                            </div>
                                            <span className="font-black text-gray-900">
                                                {dashboardData?.total_perempuan ||
                                                    0}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 group-hover:bg-blue-50/50 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <span className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-blue-200"></span>
                                                <span className="text-gray-600 font-bold text-sm">
                                                    Laki-Laki
                                                </span>
                                            </div>
                                            <span className="font-black text-gray-900">
                                                {dashboardData?.total_laki || 0}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* --- SECTION 3: AKSI CEPAT (Yellow Vibes) --- */}
                            <div className="bg-gray-900 rounded-3xl shadow-xl overflow-hidden relative group p-1">
                                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-yellow-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                                {/* Content Placeholder (Karena di code lama cuma div kosong beranimasi) */}
                                <div className="relative z-10 p-6 flex items-center justify-between">
                                    <div>
                                        <h5 className="text-white font-bold text-lg">
                                            System Status
                                        </h5>
                                        <p className="text-gray-400 text-sm">
                                            All services running smoothly
                                        </p>
                                    </div>
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {userRole === "admin" && (
                        <div className="space-y-8">
                            {/* SECTION 1: HEADER SAMBUTAN */}
                            <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">
                                        Halo, Admin{" "}
                                        {dashboardData?.nama_instansi}!
                                    </h1>
                                    <p className="text-gray-500 mt-1">
                                        Berikut adalah ringkasan aktivitas
                                        instansi Anda hari ini.
                                    </p>
                                </div>
                                <div className="text-right hidden md:block">
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                        Tanggal Hari Ini
                                    </p>
                                    <p className="text-sm font-medium text-gray-700">
                                        {new Date().toLocaleDateString(
                                            "id-ID",
                                            {
                                                weekday: "long",
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            }
                                        )}
                                    </p>
                                </div>
                            </div>

                            {/* SECTION 2: STATISTIK (3 KOLOM) */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Card 1: Token */}
                                <div className="bg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-200 rounded-xl shadow-sm hover:scale-105 duration-300 transition-all p-6 border-b-4 border-yellow-500 relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                                            Sisa Token Aktif
                                        </p>
                                        <div className="flex items-baseline gap-2 mt-2">
                                            <span className="text-4xl font-extrabold text-gray-900">
                                                {dashboardData?.sisa_token}
                                            </span>
                                            <span className="text-sm text-gray-400">
                                                unit
                                            </span>
                                        </div>
                                        <button className="mt-4 text-sm font-semibold text-yellow-600 hover:text-yellow-700 flex items-center gap-1">
                                            Top Up Sekarang{" "}
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <CreditCard className="absolute right-4 top-4 w-12 h-12 text-primary group-hover:scale-110 transition-all duration-300" />
                                </div>

                                {/* Card 2: Peserta */}
                                <div className="bg-gradient-to-r from-blue-100 via-blue-200 to-blue-200 rounded-xl shadow-sm hover:scale-105 duration-300 transition-all p-6 border-b-4 border-blue-500 relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                                            Total Peserta
                                        </p>
                                        <div className="flex items-baseline gap-2 mt-2">
                                            <span className="text-4xl font-extrabold text-gray-900">
                                                {dashboardData?.biodata_tes_count ||
                                                    0}
                                            </span>
                                            <span className="text-sm text-gray-400">
                                                orang
                                            </span>
                                        </div>
                                        <p className="mt-4 text-sm text-blue-600">
                                            Total siswa terdaftar
                                        </p>
                                    </div>
                                    <Users className="absolute right-4 top-4 w-12 h-12 text-blue-600 group-hover:scale-110 transition-all duration-300" />
                                </div>

                                {/* Card 3: Paket */}
                                <div className="bg-gradient-to-r from-green-100 via-green-200 to-green-200 rounded-xl shadow-sm hover:scale-105 duration-300 transition-all p-6 border-b-4 border-green-500 relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <p className="text-green-500 text-xs font-bold uppercase tracking-wider">
                                            Status Layanan
                                        </p>
                                        <div className="mt-2">
                                            <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                <Zap className="w-3 h-3" />{" "}
                                                Aktif
                                            </span>
                                        </div>
                                        <p className="mt-3 text-lg font-bold text-gray-900 line-clamp-1">
                                            {dashboardData?.paket_layanan}
                                        </p>
                                        <p className="text-sm text-green-500 mt-1">
                                            Sejak{" "}
                                            <b>{dashboardData?.created_at}</b>
                                        </p>
                                    </div>
                                    <CheckCircle2 className="absolute right-4 top-4 w-12 h-12 text-green-500 group-hover:scale-110 transition-all duration-300" />
                                </div>
                            </div>

                            {/* SECTION 3: GRID INFORMASI (2/3 Profil, 1/3 Support) */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Profil Detail */}
                                <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-6">
                                    <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                                        <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                                            <Building2 className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900">
                                            Profil Instansi
                                        </h3>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-400 uppercase">
                                                Nama Instansi
                                            </label>
                                            <p className="text-sm font-medium text-gray-900">
                                                {dashboardData?.nama_instansi}
                                            </p>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-400 uppercase">
                                                Email Admin
                                            </label>
                                            <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                                                <Mail className="w-4 h-4 text-gray-400" />
                                                {dashboardData?.email_admin}
                                            </div>
                                        </div>
                                        <div className="sm:col-span-2 space-y-1">
                                            <label className="text-xs font-semibold text-gray-400 uppercase">
                                                Alamat Lengkap
                                            </label>
                                            <div className="flex items-start gap-2 text-sm font-medium text-gray-900">
                                                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                                {dashboardData?.alamat_instansi}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SECTION 4: TABEL */}
                            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                                <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-gray-50 rounded-lg text-gray-600">
                                            <Activity className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">
                                                Aktivitas Terbaru
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                5 peserta terakhir yang
                                                mendaftar/tes.
                                            </p>
                                        </div>
                                    </div>
                                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline">
                                        Lihat Semua Data &rarr;
                                    </button>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                                            <tr>
                                                <th className="px-6 py-4">
                                                    Nama Peserta
                                                </th>
                                                <th className="px-6 py-4">
                                                    Tanggal Tes
                                                </th>
                                                <th className="px-6 py-4">
                                                    Hasil
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {dashboardData?.recent_participants?.map(
                                                (peserta) => (
                                                    <tr
                                                        key={peserta.id}
                                                        className="hover:bg-gray-50 transition-colors"
                                                    >
                                                        <td className="px-6 py-4">
                                                            <p className="font-semibold text-gray-900">
                                                                {peserta.nama}
                                                            </p>
                                                            <p className="text-xs text-gray-500">
                                                                {peserta.email}
                                                            </p>
                                                        </td>
                                                        <td className="px-6 py-4 text-gray-600 flex items-center gap-2">
                                                            <Calendar className="w-3.5 h-3.5" />
                                                            {
                                                                peserta.tanggal_tes
                                                            }
                                                        </td>

                                                        <td className="px-6 py-4 font-medium text-indigo-600">
                                                            <PrimaryButton className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium">
                                                                LIHAT HASIL
                                                            </PrimaryButton>
                                                        </td>
                                                    </tr>
                                                )
                                            )}

                                            {(!dashboardData?.recent_participants ||
                                                dashboardData
                                                    .recent_participants
                                                    .length === 0) && (
                                                <tr>
                                                    <td
                                                        colSpan="4"
                                                        className="px-6 py-8 text-center text-gray-500"
                                                    >
                                                        Belum ada data aktivitas
                                                        terbaru.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ================================================== */}
                    {/* TAMPILAN 3: PERSONAL USER */}
                    {/* ================================================== */}
                    {userRole === "personal" && (
                        <div className="space-y-10">
                            {/* Header Personal */}
                            <div className="flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-indigo-100">
                                <div>
                                    <h3 className="text-2xl font-extrabold text-gray-900">
                                        Halo, {auth.user.nama_lengkap}!
                                    </h3>
                                    <p className="text-gray-500 mt-1">
                                        Selamat datang kembali. Apa yang ingin
                                        Anda lakukan hari ini?
                                    </p>
                                </div>

                                {/* Token Badge */}
                                <div className="mt-4 md:mt-0 flex items-center gap-3 bg-indigo-50 px-5 py-3 rounded-xl border border-indigo-100">
                                    <div className="bg-indigo-600 p-2 rounded-full text-white">
                                        <CreditCard size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                                            Saldo Token
                                        </p>
                                        <p className="text-xl font-black text-indigo-900">
                                            {auth.user.balance}{" "}
                                            <span className="text-xs font-medium text-indigo-500">
                                                unit
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* --- BAGIAN TOMBOL AKSI (DIPISAH JADI 3 CARD) --- */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Card 1: Mulai Tes */}
                                <div
                                    onClick={handleStartTes}
                                    className="bg-gradient-to-br from-yellow-600 to-yellow-800 rounded-2xl p-6 shadow-lg shadow-yellow-200 cursor-pointer hover:scale-[1.02] transition-transform group relative overflow-hidden text-white"
                                >
                                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
                                    <Brain className="w-10 h-10 mb-4 text-yellow-200 group-hover:text-white transition-colors" />
                                    <h3 className="text-xl font-bold mb-1">
                                        Mulai Tes Personal
                                    </h3>
                                    <p className="text-indigo-100 text-sm mb-6">
                                        Temukan potensi diri Anda melalui tes
                                        karakter mendalam.
                                    </p>
                                    <span className="inline-flex items-center gap-2 text-sm font-bold bg-white/20 px-4 py-2 rounded-lg group-hover:bg-white group-hover:text-indigo-700 transition-all">
                                        Mulai Sekarang{" "}
                                        <ChevronRight size={16} />
                                    </span>
                                </div>

                                {/* Card 2: Beri Hadiah */}
                                <div
                                    onClick={handleStartGift}
                                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:border-pink-200 hover:shadow-md transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-pink-50 rounded-bl-full -mr-2 -mt-2 transition-all group-hover:bg-pink-100"></div>
                                    <Gift className="w-10 h-10 mb-4 text-pink-500" />
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                                        Beri Hadiah
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-6">
                                        Kirim token tes kepada teman atau
                                        kerabat Anda.
                                    </p>
                                    <span className="inline-flex items-center gap-2 text-sm font-bold text-pink-600 group-hover:translate-x-1 transition-transform">
                                        Kirim Gift <ChevronRight size={16} />
                                    </span>
                                </div>

                                {/* Card 3: Beli Token */}
                                <div
                                    onClick={handlePurchaseToken}
                                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 cursor-pointer hover:border-emerald-200 hover:shadow-md transition-all group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-50 rounded-bl-full -mr-2 -mt-2 transition-all group-hover:bg-emerald-100"></div>
                                    <ShoppingBag className="w-10 h-10 mb-4 text-emerald-500" />
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                                        Beli Token
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-6">
                                        Isi ulang saldo token Anda untuk tes
                                        lebih lanjut.
                                    </p>
                                    <span className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
                                        Top Up <ChevronRight size={16} />
                                    </span>
                                </div>
                            </div>

                            {/* Grid Karakter (Info Edukasi) */}
                            <div>
                                <div className="text-center mb-8">
                                    <h3 className="text-xl font-bold text-gray-900">
                                        9 Tipe Kepribadian
                                    </h3>
                                    <p className="text-gray-500">
                                        Pelajari berbagai karakteristik unik
                                        manusia
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {nineCharacters.map((char, idx) => {
                                        const IconComponent = char.icon;
                                        return (
                                            <div
                                                key={idx}
                                                className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                                            >
                                                <div className="flex items-center gap-4 mb-3">
                                                    <div
                                                        className={`p-3 rounded-lg ${char.color.replace(
                                                            "border-",
                                                            ""
                                                        )} bg-opacity-20`}
                                                    >
                                                        <IconComponent
                                                            className={`w-6 h-6 ${
                                                                char.color.split(
                                                                    " "
                                                                )[0]
                                                            }`}
                                                        />
                                                    </div>
                                                    <h4 className="font-bold text-gray-900">
                                                        {char.title}
                                                    </h4>
                                                </div>
                                                <p className="text-sm text-gray-600 leading-relaxed">
                                                    {char.desc}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
