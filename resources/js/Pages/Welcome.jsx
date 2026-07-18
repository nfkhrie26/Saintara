import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Smartphone } from "lucide-react";
import {
    Menu,
    X,
    ChevronRight,
    ChevronLeft,
    Brain,
    BookOpen,
    Layers,
    Zap,
    UserPlus,
    Star,
    Heart,
    Shield,
    Target,
    Users,
    Activity,
    Smile,
    Layout,
    Briefcase,
    Fingerprint,
    Calendar,
    MapPin,
    Lightbulb,
    Compass,
    Anchor,
    ArrowRight,
    PhoneCall,
    Instagram,
    MailPlus,
} from "lucide-react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import PrimaryButton from "@/Components/PrimaryButton";

// --- KOMPONEN UI DASAR ---
const FadeIn = ({ children, delay = 0, className = "" }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isClicked, setIsClickked] = useState(false);
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            });
        });
        if (domRef.current) observer.observe(domRef.current);
        return () => {
            if (domRef.current) observer.unobserve(domRef.current);
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`transition-all duration-1000 ease-out transform ${
                isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
            } ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

// --- KOMPONEN HALAMAN AGENDA ---
const AgendaSection = ({ agendas = [], className = "" }) => {
    const displayAgendas =
        agendas && agendas.length > 0
            ? agendas
            : agendas === undefined
            ? MOCK_AGENDAS
            : [];

    const isEmpty = !displayAgendas || displayAgendas.length === 0;

    return (
        <section
            className={`py-24 px-4 bg-white relative min-h-screen ${className}`}
        >
            <div className="max-w-7xl mx-auto">
                <FadeIn>
                    <div className="text-center mb-16">
                        <span className="text-yellow-600 font-bold tracking-wider uppercase text-sm">
                            Jadwal Kegiatan
                        </span>
                        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-2 mb-6">
                            Agenda Mendatang
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                            Ikuti berbagai kegiatan, seminar, dan workshop
                            menarik bersama Saintara.
                        </p>
                    </div>
                </FadeIn>

                {isEmpty ? (
                    <FadeIn>
                        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
                            <Calendar
                                className="mx-auto text-gray-300 mb-4"
                                size={64}
                            />
                            <h3 className="text-xl font-bold text-gray-600">
                                Belum ada agenda saat ini
                            </h3>
                            <p className="text-gray-400">
                                Nantikan jadwal terbaru dari kami.
                            </p>
                        </div>
                    </FadeIn>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {displayAgendas.map((item, idx) => (
                            <FadeIn key={item.id} delay={idx * 100}>
                                <div className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full hover:-translate-y-2">
                                    {/* Image Area */}
                                    <div className="relative h-48 bg-gray-200 overflow-hidden">
                                        {item.image_url ? (
                                            <img
                                                src={item.image_url}
                                                alt={item.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-yellow-50 text-yellow-600">
                                                <Calendar
                                                    size={48}
                                                    opacity={0.5}
                                                />
                                            </div>
                                        )}
                                        {/* Date Badge */}
                                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-3 shadow-lg text-center min-w-[70px]">
                                            <div className="text-xl font-black text-gray-900 leading-none">
                                                {item.day}
                                            </div>
                                            <div className="text-xs font-bold text-yellow-600 uppercase mt-1">
                                                {item.month}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8 flex flex-col flex-grow">
                                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                                            <MapPin
                                                size={16}
                                                className="text-yellow-500"
                                            />
                                            <span className="truncate">
                                                {item.location}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-yellow-600 transition">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                                            {item.description}
                                        </p>
                                        <button className="w-full py-3 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-900 hover:text-white transition text-sm mt-auto">
                                            Lihat Detail
                                        </button>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

// --- KOMPONEN HALAMAN UTAMA (BERANDA) ---
const HomePage = ({ navigateTo, agendas }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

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

    const nextSlide = () =>
        setCurrentSlide((prev) =>
            prev === nineCharacters.length - 1 ? 0 : prev + 1
        );
    const prevSlide = () =>
        setCurrentSlide((prev) =>
            prev === 0 ? nineCharacters.length - 1 : prev - 1
        );

    const whyPoints = [
        {
            title: "Gali Potensi Terpendam",
            desc: "Memberikan perubahan dan menggali makna kekuatan yang terpendam dalam diri untuk kesuksesan yang membahagiakan.",
            icon: Lightbulb,
        },
        {
            title: "Temukan Jati Diri Utuh",
            desc: "Membantu Anda menjadi diri yang utuh dan menemukan jati diri yang sesungguhnya tanpa menghakimi atau memaksa.",
            icon: Compass,
        },
        {
            title: "Kendali di Tangan Anda",
            desc: "Pilihan penuh ada di genggaman Anda: ingin bertumbuh cepat dengan mengenal diri atau tetap terombang-ambing.",
            icon: Anchor,
        },
    ];

    const benefits = [
        {
            title: "Identitas Dasar",
            desc: "Pahami kekuatan, kelemahan, dan motivasi intrinsik Anda secara mendalam.",
            icon: Fingerprint,
        },
        {
            title: "Relasi Sosial",
            desc: "Temukan cara terbaik berinteraksi dengan pasangan, teman, dan rekan kerja.",
            icon: Users,
        },
        {
            title: "Potensi Diri",
            desc: "Gali potensi karir dan personal yang paling sesuai dengan karakter Anda.",
            icon: Target,
        },
        {
            title: "Gaya Belajar",
            desc: "Optimalkan proses belajar Anda dengan metode yang paling efektif dan menyenangkan.",
            icon: Brain,
        },
        {
            title: "Kehidupan Praktis",
            desc: "Dapatkan tips praktis untuk manajemen stres, keuangan, dan pengambilan keputusan.",
            icon: Briefcase,
        },
    ];

    const faqData = [
        {
            q: "Apakah Saintara cocok untuk semua umur??",
            a: "Saintara cocok untuk semua kalangan. Mulai dari anak-anak, remaja, dewasa, hingga orang tua. Baik untuk individu, pasangan, tim, maupun organisasi yang ingin memahami karakter, potensi, dan pola interaksi secara lebih mendalam. Satu tes, manfaat luas untuk perkembangan diri dan hubungan Anda.",
        },
        {
            q: "Apakah data pribadi saya aman?",
            a: "Sangat aman. Kami tidak akan pernah menjual data pribadi Anda kepada pihak ketiga.",
        },
        {
            q: "Berapa lama waktu yang dibutuhkan untuk tes?",
            a: "Anda hanya perlu mengisi beberapa biodata dasar seperti nama lengkap dan nama panggilan, tanpa informasi pribadi sensitif. Setelah itu, hasil tes akan muncul dalam hitungan detik dan Anda siap akan memahami diri sendiri.",
        },
        {
            q: "Apakah hasil tes bisa berubah seiring waktu?",
            a: "Hasil tes akan terus sama karena yang kami nilai adalah karakter alami anda yang telah ada sejak anda lahir, bukan karakter yang berubah seiring waktu",
        },
    ];

    const [openIndex, setOpenIndex] = useState(null);
    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="space-y-24">
            {/* 1. Hero Section */}
            <section
                className="pt-36 pb-64 px-4 rounded-b-md relative overflow-hidden min-h-[90vh] flex items-center bg-cover bg-[60%_70%] md:bg-center bg-no-repeat 
                  bg-[url('/images/home-image.jpg')] before:absolute before:inset-0 before:bg-white/80 before:content-['']"
            >
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>

                <div className="max-w-7xl mx-auto mt-12 text-center relative z-10">
                    <FadeIn>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                            Kenali Karakter Alami &{" "}
                            <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-500">
                                Potensi Mendalam Anda
                            </span>
                        </h1>
                        <p className="text-xl text-gray-800 max-w-3xl mx-auto leading-relaxed mb-10">
                            Peta sempurna kehidupan untuk menggali potensi dan
                            menjadi diri sendiri. Temukan cetak biru kesuksesan
                            untuk Anda, pasangan, keluarga, dan tim.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <a
                                href="/register"
                                className="bg-[#EAB308] hover:bg-[#CA8A04] text-white text-lg px-8 py-4 rounded-full font-bold shadow-xl transition transform hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                <UserPlus size={20} /> Coba Tes Sekarang
                            </a>
                            <button
                                onClick={() => navigateTo("about")}
                                className="bg-white border-2 border-yellow-400 text-gray-700 text-lg px-8 py-4 rounded-full font-bold hover:border-gray-400 hover:scale-105 transition"
                            >
                                Tentang Saintara
                            </button>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* 2. Mengapa Saintara */}
            <section className="bg-gray-50 py-20 px-4 rounded-3xl mx-4 md:mx-8">
                <div className="max-w-7xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                                Mengapa Saintara?
                            </h2>
                            <p className="text-gray-500 max-w-2xl mx-auto">
                                Pendekatan kami berbeda. Kami fokus pada
                                penemuan DNA karakter alami yang autentik.
                            </p>
                        </div>
                    </FadeIn>
                    <div className="grid md:grid-cols-3 gap-8">
                        {whyPoints.map((point, idx) => (
                            <FadeIn
                                key={idx}
                                delay={idx * 150}
                                className="h-full"
                            >
                                <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center group">
                                    <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition-colors duration-300 rotate-3 group-hover:rotate-6">
                                        <point.icon className="w-8 h-8 text-yellow-600 group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                                        {point.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {point.desc}
                                    </p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Apa yang Akan Anda Dapatkan */}
            <section className="bg-[#EAB308] py-24 px-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px]"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
                                Apa yang Akan Anda Dapatkan?
                            </h2>
                            <p className="text-lg md:text-xl text-gray-900 max-w-3xl mx-auto font-medium leading-relaxed">
                                Lebih dari{" "}
                                <span className="font-black bg-white/30 px-2 rounded">
                                    35+ rahasia karakter alami
                                </span>{" "}
                                akan terungkap, memberikan Anda peta jalan untuk
                                pengembangan diri yang terarah.
                            </p>
                        </div>
                    </FadeIn>
                    <div className="flex flex-wrap justify-center gap-6">
                        {benefits.map((benefit, idx) => (
                            <FadeIn
                                key={idx}
                                delay={idx * 100}
                                className="w-full md:w-[calc(33.333%-1rem)] flex-grow-0"
                            >
                                <div className="bg-white p-8 rounded-3xl shadow-xl h-full hover:scale-[1.02] transition-transform duration-300 flex flex-col items-start text-left border-b-4 border-gray-200 group">
                                    <div className="p-0 mb-4 text-gray-900 group-hover:text-yellow-400">
                                        <benefit.icon
                                            size={32}
                                            strokeWidth={1.5}
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        {benefit.desc}
                                    </p>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <button
                            onClick={() => navigateTo("types")}
                            className="bg-gray-900 text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition inline-flex items-center gap-2 shadow-lg"
                        >
                            Lihat Detail Selengkapnya <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </section>

            {/* --- BAGIAN AGENDA SUDAH DIHAPUS DARI SINI --- */}

            {/* 4. Karakter Saintara (Carousel) */}
            <section className="max-w-7xl mx-auto px-4 overflow-hidden relative py-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        9 Tipe Karakter Dasar
                    </h2>
                    <p className="text-gray-500 mt-4">
                        Kenali berbagai macam karakter dasar manusia. Manakah
                        yang paling menggambarkan Anda?
                    </p>
                </div>
                <FadeIn delay={200}>
                    <div className="relative max-w-5xl mx-auto">
                        <button
                            onClick={prevSlide}
                            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-12 z-20 p-3 rounded-full bg-white shadow-lg text-gray-600 hover:text-yellow-600 hover:scale-110 transition border border-gray-100 group"
                        >
                            <ChevronLeft
                                size={24}
                                className="group-hover:-translate-x-1 transition"
                            />
                        </button>
                        <div className="overflow-hidden rounded-3xl shadow-2xl border border-gray-100 bg-white">
                            <div
                                className="flex transition-transform duration-500 ease-out"
                                style={{
                                    transform: `translateX(-${
                                        currentSlide * 100
                                    }%)`,
                                }}
                            >
                                {nineCharacters.map((type, idx) => (
                                    <div
                                        key={idx}
                                        className="w-full flex-shrink-0 p-8 md:p-16 flex flex-col md:flex-row items-center gap-8 md:gap-16"
                                    >
                                        <div
                                            className={`w-full md:w-1/2 aspect-square rounded-3xl ${type.color} border-4 flex items-center justify-center shadow-inner relative overflow-hidden group`}
                                        >
                                            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                            <type.icon
                                                size={120}
                                                className="opacity-90 drop-shadow-md transform group-hover:scale-110 transition duration-500"
                                            />
                                        </div>
                                        <div className="w-full md:w-1/2 text-center md:text-left">
                                            <div className="inline-block px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold text-gray-500 mb-6 uppercase tracking-wider">
                                                Tipe Karakter #{idx + 1}
                                            </div>
                                            <h3 className="text-4xl font-bold text-gray-800 mb-4">
                                                {type.title}
                                            </h3>
                                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                                {type.desc}
                                            </p>
                                            <button
                                                onClick={() =>
                                                    navigateTo("types")
                                                }
                                                className="inline-flex items-center gap-2 text-yellow-600 font-bold hover:text-yellow-700 transition group"
                                            >
                                                Pelajari Lebih Lanjut{" "}
                                                <ChevronRight
                                                    size={18}
                                                    className="group-hover:translate-x-1 transition"
                                                />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={nextSlide}
                            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-12 z-20 p-3 rounded-full bg-white shadow-lg text-gray-600 hover:text-yellow-600 hover:scale-110 transition border border-gray-100 group"
                        >
                            <ChevronRight
                                size={24}
                                className="group-hover:translate-x-1 transition"
                            />
                        </button>
                    </div>
                </FadeIn>
            </section>

            {/* 8. FAQ */}
            <section className="max-w-4xl mx-auto pb-12 py-24 px-4 relative overflow-hidden">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Pertanyaan Umum (FAQ)
                </h2>
                <div className="space-y-4">
                    {faqData.map((item, idx) => (
                        <FadeIn key={idx} delay={idx * 100}>
                            <div
                                key={idx}
                                className={`border rounded-xl transition-all duration-300 bg-white overflow-hidden ${
                                    openIndex === idx
                                        ? "border-yellow-400 shadow-md ring-1 ring-yellow-200"
                                        : "border-gray-200 hover:border-yellow-400"
                                }`}
                            >
                                <button
                                    onClick={() => handleToggle(idx)}
                                    className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
                                >
                                    <h3
                                        className={`font-semibold transition-colors ${
                                            openIndex === idx
                                                ? "text-yellow-600"
                                                : "text-gray-700 group-hover:text-yellow-600"
                                        }`}
                                    >
                                        {item.q}
                                    </h3>
                                    <ChevronRight
                                        size={20}
                                        className={`text-gray-400 transition-transform duration-350 ${
                                            openIndex === idx
                                                ? "rotate-90 text-yellow-500"
                                                : "rotate-0"
                                        }`}
                                    />
                                </button>

                                <div
                                    className={`transition-all duration-500 ease-in-out overflow-hidden ${
                                        openIndex === idx
                                            ? "max-h-50 opacity-100"
                                            : "max-h-0 opacity-0"
                                    }`}
                                >
                                    <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 mt-2">
                                        {item.a}
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* 5. CTA Penutup */}
            <section className="bg-gray-900 py-24 px-4 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#eab308_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <FadeIn className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        Sudah siap menemukan{" "}
                        <span className="text-yellow-500">
                            Potensi Alami Terbaik
                        </span>{" "}
                        Anda?
                    </h2>
                    <p className="text-gray-400 mb-10 text-lg">
                        Mulailah perjalanan transformasi diri bersama Saintara
                        hari ini.
                    </p>
                    <a
                        href="/register"
                        className="bg-[#EAB308] hover:bg-[#CA8A04] text-white text-xl px-12 py-5 rounded-full font-bold shadow-2xl transition transform hover:scale-105 inline-flex items-center justify-center gap-3"
                    >
                        Ikuti Tes Saintara Sekarang
                    </a>
                </FadeIn>
            </section>
        </div>
    );
};

// --- KOMPONEN HALAMAN TENTANG KAMI (ABOUT) ---
const AboutPage = () => (
    <div className="pt-32 pb-24 px-4 max-w-5xl mx-auto space-y-16">
        <FadeIn>
            <div className="text-center mb-12">
                <span className="text-yellow-600 font-bold tracking-wider uppercase text-sm">
                    Tentang Kami
                </span>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-3">
                    Mengenal Saintara Lebih Dalam
                </h1>
            </div>
        </FadeIn>
        <FadeIn delay={200}>
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                    <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                        <Brain size={24} />
                    </div>
                    Apa Itu Saintara?
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                    <strong>Saintara</strong> adalah akronim dari{" "}
                    <em>
                        Sistem Analisis Intelegensi Tabiat dan Karakter Alami
                    </em>
                    . Ini bukan sekadar tes kepribadian biasa, melainkan sebuah
                    sistem revolusioner yang mendorong individu untuk menemukan
                    jati diri autentik mereka. Kami hadir tanpa menghakimi atau
                    melabeli secara negatif. Sistem ini dirancang inklusif untuk
                    segala usia, gender, dan latar belakang sosial guna
                    meningkatkan produktivitas, memperbaiki komunikasi, memahami
                    bahasa cinta, serta mengoptimalkan gaya belajar.
                </p>
            </div>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-8">
            <FadeIn delay={300} className="h-full">
                <div className="bg-gray-50 p-8 rounded-3xl h-full border border-gray-200">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
                        <Activity className="text-yellow-600" /> Cara Kerja
                        Saintara
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Sistem kami memproses data melalui algoritma unik yang
                        memetakan "DNA Alami" karakter Anda. Berbeda dengan tes
                        konvensional yang memakan waktu lama, proses Saintara
                        sangat efisien—hanya membutuhkan sedikit data input dan
                        waktu pemrosesan kurang dari 5 menit.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Karakter alami ini bersifat dinamis; ia bisa tumbuh,
                        berkembang, atau bahkan terpendam tergantung perjalanan
                        hidup. Saintara membantu Anda menemukan kembali "cetak
                        biru" tersebut.
                    </p>
                </div>
            </FadeIn>
            <FadeIn delay={400} className="h-full">
                <div className="bg-gray-50 p-8 rounded-3xl h-full border border-gray-200">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800">
                        <Zap className="text-yellow-600" /> Pendekatan Disruptif
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Banyak tes kepribadian mengandalkan tanya-jawab panjang
                        yang hasilnya sering bias oleh kondisi psikologis sesaat
                        (mood). Saintara menggunakan pendekatan disruptif yang
                        objektif.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Hasil analisis kami cenderung stabil dan konsisten
                        karena berbasis pada potensi unik yang tertanam layaknya
                        DNA kehidupan. Anda hanya perlu fokus mengembangkan hal
                        positif dan mengantisipasi tantangan alaminya.
                    </p>
                </div>
            </FadeIn>
        </div>
        <FadeIn delay={500}>
            <div className="bg-yellow-50 p-10 rounded-3xl text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Filosofi Kami
                </h3>
                <p className="text-lg text-gray-700 italic max-w-3xl mx-auto">
                    "Saintara adalah bentuk ikhtiar untuk menemukan
                    kecenderungan alami agar lebih mudah dikembangkan. Hasil tes
                    ini bukan vonis mutlak, melainkan panduan elastis yang
                    berubah mengikuti ilmu dan pengalaman. Kami percaya pada
                    esensi ketuhanan yang melekat dalam setiap aspek kehidupan,
                    dan Saintara hadir untuk membantu Anda bertemu dengan versi
                    terbaik dari diri Anda."
                </p>
            </div>
        </FadeIn>
    </div>
);

const ContactsPage = () => {
    const Pesan = encodeURIComponent(
        "Halo Admin Saintara! Saya tertarik untuk mengetahui lebih lanjut tentang layanan dan produk yang Anda tawarkan."
    );
    // Data Email
    const emailAddress = "naufalfakhrie26@gmail.com";
    const emailSubject = encodeURIComponent("Halo Admin Saintara");
    let emailUrl = `mailto:${emailAddress}?subject=${emailSubject}`;
    if (typeof window !== "undefined") {
        const isMobile =
            /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                navigator.userAgent
            );

        if (!isMobile) {
            emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${emailSubject}`;
        }
    }
    const ContactsCard = ({
        title,
        href,
        icon: Icon = PhoneCall,
        iconBgColor,
        iconTextColor,
        buttonText,
    }) => {
        return (
            <div
                className="
            flex flex-col 
            bg-white 
            rounded-lg 
            shadow-xl hover:shadow-2xl 
            transition duration-300 
            overflow-hidden
            h-full w-80
            m-8
            text-center
        "
            >
                <div
                    className={`
                ${iconBgColor} 
                h-40 sm:h-48 flex justify-center items-center 
                rounded-t-lg
                p-6
            `}
                >
                    <div className={`p-4 rounded-full ${iconTextColor}`}>
                        <Icon className="w-16 h-16 stroke-2" />
                    </div>
                </div>
                <div className="p-6 flex flex-col justify-end flex-grow">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-6">
                            {title}
                        </h3>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                            mt-4 
                            w-full py-3 
                            border border-gray-300 
                            text-gray-600 font-semibold 
                            rounded-lg 
                            hover:border-indigo-500 hover:text-indigo-500
                            transition duration-150
                            text-center block 
                        "
                        >
                            {buttonText}
                        </a>
                    </div>
                </div>
            </div>
        );
    };
    return (
        <>
            <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
                <div className="text-4xl font-bold text-center flex flex-col">
                    Hubungi Kami Untuk Informasi Lebih Lanjut
                    <span className="text-lg font-semibold text-gray-400">
                        Kami siap melayani anda kapanpun
                    </span>
                </div>
                <div className="flex flex-wrap justify-center mt-12">
                    <ContactsCard
                        title="Instagram"
                        href="https://instagram.com/saintara.id"
                        iconBgColor="bg-purple-100"
                        iconTextColor="text-purple-600"
                        buttonText="Instagram"
                        icon={Instagram}
                    />
                    <ContactsCard
                        title="WhatsApp"
                        href={`https://wa.me/6281282315879?text=${Pesan}`}
                        iconBgColor="bg-green-100"
                        iconTextColor="text-green-600"
                        buttonText="WhatsApp"
                    />
                    <ContactsCard
                        title="Email"
                        href={emailUrl}
                        iconBgColor="bg-red-100"
                        iconTextColor="text-red-600"
                        buttonText="Email"
                        icon={MailPlus}
                        target={
                            typeof window !== "undefined" &&
                            !/Android|iPhone/i.test(navigator.userAgent)
                                ? "_blank"
                                : undefined
                        }
                    />
                </div>
            </div>
        </>
    );
};

// --- KOMPONEN HALAMAN TIPE KEPRIBADIAN (TYPES) ---
const TypesPage = () => {
    const frameworks = [
        {
            id: 1,
            title: "Identitas Dasar",
            icon: Users,
            items: [
                "Sistem Operasi Otak (Kiri/Kanan/Limbik)",
                "Arah Ekspresi (Introvert/Extrovert)",
                "Unsur Karakter (Sensing/Thinking/Feeling/Intuiting)",
                "Warna Karakter & Makna",
                "Kata Kunci Karakter",
            ],
        },
        {
            id: 2,
            title: "Fondasi Kehidupan",
            icon: Shield,
            items: [
                "Kemistri Alami",
                "Peranan Ideal dalam Tim/Keluarga",
                "Target & Kunci Sukses",
                "Harapan Alami",
                "Mental & Kecenderungan Alami",
                "Ketakutan Diri",
            ],
        },
        {
            id: 3,
            title: "Relasi Sosial",
            icon: Heart,
            items: [
                "Kecocokan Pasangan (Ranking)",
                "Saran Ideal Rumah Tangga",
                "Kecocokan Pertemanan",
                "Tipe Coach & Mentor Ideal",
                "Bahasa Cinta Dominan",
            ],
        },
        {
            id: 4,
            title: "Potensi Diri",
            icon: Star,
            items: [
                "Kekuatan & Kelebihan Alami",
                "Tantangan & Kelemahan",
                "Catatan Potensi vs Ancaman",
                "Apresiasi Diri",
                "Sumber Kebahagiaan Utama",
            ],
        },
        {
            id: 5,
            title: "Belajar & Berkembang",
            icon: BookOpen,
            items: [
                "Gaya Belajar Efektif",
                "Cara Naikkan Minat Belajar",
                "Jurusan Sekolah/Kuliah",
                "Rekomendasi Karir & Profesi",
                "Tips Strategi Berbisnis",
                "Nasehat Kehidupan Penting",
            ],
        },
        {
            id: 6,
            title: "Kehidupan Praktis",
            icon: Layout,
            items: [
                "Tabiat Mengelola Uang",
                "Pola Cara Bekerja",
                "Pengendalian Mood",
                "Pemicu Emosi & Stres",
                "Saran Aktivitas Olahraga",
            ],
        },
    ];
    return (
        <div className="pt-32 pb-24 px-4 max-w-6xl mx-auto">
            <FadeIn>
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                        35 Dimensi Karakter
                    </h1>
                    <p className="text-xl text-gray-500 max-w-3xl mx-auto">
                        Saintara mengungkap setidaknya{" "}
                        <span className="font-bold text-yellow-600">
                            35+ aspek karakter alami
                        </span>{" "}
                        Anda yang kami kelompokkan ke dalam 6 Kerangka Utama.
                    </p>
                </div>
            </FadeIn>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {frameworks.map((fw, idx) => (
                    <FadeIn key={fw.id} delay={idx * 100} className="h-full">
                        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-full hover:shadow-xl transition-shadow duration-300 flex flex-col">
                            <div className="w-14 h-14 bg-yellow-50 rounded-2xl flex items-center justify-center text-yellow-600 mb-6">
                                <fw.icon size={28} />
                            </div>{" "}
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                {fw.id}. {fw.title}
                            </h3>
                            <ul className="space-y-3 flex-grow">
                                {fw.items.map((item, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start text-gray-600 text-sm"
                                    >
                                        <div className="mt-1.5 w-1.5 h-1.5 bg-yellow-400 rounded-full mr-3 flex-shrink-0"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FadeIn>
                ))}
            </div>{" "}
            <FadeIn delay={600}>
                <div className="mt-20 bg-gray-900 text-white rounded-3xl p-10 text-center">
                    <h3 className="text-2xl font-bold mb-4">
                        Dari "Tidak Kenal" Menjadi "Paham Sepenuhnya"
                    </h3>
                    <p className="text-gray-300 max-w-3xl mx-auto mb-8">
                        Wawasan tes Saintara dirancang untuk menjadi tindakan
                        nyata. Kami menawarkan panduan praktis untuk memahami
                        diri sendiri, pasangan, rekan kerja, dan sahabat di
                        jalur pengembangan karakter alami.
                    </p>
                    <a
                        href="/register"
                        className="bg-[#EAB308] hover:bg-[#CA8A04] text-white px-8 py-3 rounded-full font-bold transition whitespace-nowrap inline-block min-w-[220px]"
                    >
                        Ungkap 35 Karakter Saya
                    </a>
                </div>
            </FadeIn>
        </div>
    );
};

// --- KOMPONEN HALAMAN PRODUK (PRICING) ---
const PricingPage = () => (
    <div className="pt-32 pb-24 px-4 max-w-4xl mx-auto text-center">
        <FadeIn>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
                Pilih Jalan Keberhasilanmu
            </h1>
        </FadeIn>
        <FadeIn delay={200}>
            <div className="max-h-lg mx-auto mt-12">
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border-4 border-yellow-400">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#FFD700] text-gray-900 text-sm font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-lg">
                        PILIHAN TERBAIK
                    </div>
                    <div className="pt-4 mb-6 text-center">
                        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
                            Full Report Saintara
                        </h2>
                        <p className="text-lg font-medium text-gray-500 mt-2">
                            Pahami diri Anda seutuhnya
                        </p>
                    </div>

                    <div className="text-center mb-6">
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-lg text-gray-500 line-through font-medium">
                                Rp 750K
                            </span>
                            <div className="text-6xl font-black text-[#EAB308] mt-1">
                                Rp 350K
                            </div>

                            <span className="text-md font-semibold text-green-600 mt-2 p-1 bg-green-50 rounded">
                                Anda Hemat 53%!
                            </span>
                        </div>
                    </div>

                    <hr className="border-t border-gray-200 mt-6 mb-8" />

                    {/* Deskripsi (Checklist) */}
                    <ul className="space-y-5">
                        {/* Item 1 */}
                        <li className="flex items-center">
                            <svg
                                className="w-7 h-7 text-[#EAB308] flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2.5"
                                    d="M5 13l4 4L19 7"
                                ></path>
                            </svg>
                            <p className="ml-4 text-lg text-gray-700 font-medium">
                                Akses penuh{" "}
                                <span className="font-bold">
                                    Full Report 35 Karakter
                                </span>
                                .
                            </p>
                        </li>

                        {/* Item 2 */}
                        <li className="flex items-center">
                            <svg
                                className="w-7 h-7 text-[#EAB308] flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2.5"
                                    d="M5 13l4 4L19 7"
                                ></path>
                            </svg>
                            <p className="ml-4 text-lg text-gray-700 font-medium">
                                Panduan praktis untuk{" "}
                                <span className="font-bold">
                                    pengembangan diri
                                </span>
                                .
                            </p>
                        </li>

                        {/* Item 3 */}
                        <li className="flex items-center">
                            <svg
                                className="w-7 h-7 text-[#EAB308] flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2.5"
                                    d="M5 13l4 4L19 7"
                                ></path>
                            </svg>
                            <p className="ml-4 text-lg text-gray-700 font-medium">
                                <span className="font-bold">Satu kali tes</span>{" "}
                                untuk pemahaman seumur hidup.
                            </p>
                        </li>
                    </ul>

                    {/* Tombol CTA */}
                    <a
                        href="/register"
                        className="block w-full bg-[#EAB308] hover:bg-[#CA8A04] text-white text-xl font-bold py-4 rounded-xl shadow-xl transition transform hover:scale-[1.02] mt-10 uppercase tracking-wider"
                    >
                        UNGKAP 35 KARAKTER SAYA
                    </a>
                </div>
            </div>
        </FadeIn>
    </div>
);

// --- MAIN COMPONENT ---
export default function Welcome(props) {
    // BACK TO TOP
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (typeof window !== "undefined" && window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const { agendas } = props;
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activePage, setActivePage] = useState("home");

    const handleNavClick = (page) => {
        setActivePage(page);
        setIsMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const navItems = [
        { id: "home", label: "Beranda" },
        { id: "about", label: "Tentang Kami" },
        { id: "types", label: "Tipe Kepribadian" },
        { id: "pricing", label: "Produk" },
        { id: "events", label: "Events" },
        { id: "contacts", label: "Kontak" },
    ];
    console.log(window.scrollY);

    return (
        <div className="scroll-smooth min-h-screen bg-white font-sans text-gray-800 selection:bg-yellow-200 selection:text-yellow-900 overflow-x-hidden flex flex-col">
            {/* NAVBAR */}
            <div className="fixed top-0 w-full z-50 p-4">
                <nav className="max-w-7xl mx-auto flex justify-between items-center h-16 rounded-full bg-white/90 backdrop-blur-md shadow-lg px-6 lg:px-8 border border-white/20 transition-all">
                    <div
                        className="flex-shrink-0 flex items-center gap-3 cursor-pointer"
                        onClick={() => handleNavClick("home")}
                    >
                        <ApplicationLogo className="block h-9 w-auto text-yellow-600" />
                        <span className="font-bold text-lg md:text-xl tracking-tight text-gray-900 inline">
                            SAINTARA
                        </span>
                    </div>

                    <div className="hidden md:flex space-x-4 lg:space-x-8 items-center">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`font-medium transition text-sm uppercase tracking-wide whitespace-nowrap ${
                                    activePage === item.id
                                        ? "text-yellow-600 font-bold"
                                        : "text-gray-600 hover:text-yellow-600"
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        <a
                            href="/login"
                            className="text-gray-600 hover:text-yellow-600 font-bold transition px-4 py-2"
                        >
                            Masuk
                        </a>
                        <a
                            href="/register"
                            className="bg-[#EAB308] hover:bg-[#CA8A04] text-white px-6 py-2.5 rounded-full font-bold shadow-md transition transform hover:scale-105 flex items-center gap-2"
                        >
                            Daftar <ChevronRight size={16} />
                        </a>
                    </div>

                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() =>
                                setIsMobileMenuOpen(!isMobileMenuOpen)
                            }
                            className="text-gray-600 hover:text-yellow-600 p-2"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-7 w-7" />
                            ) : (
                                <Menu className="h-7 w-7" />
                            )}
                        </button>
                    </div>
                </nav>

                {/* Mobile Dropdown */}
                <div
                    className={`md:hidden bg-white/95 backdrop-blur-md absolute left-4 right-4 top-24 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 origin-top ${
                        isMobileMenuOpen
                            ? "max-h-[500px] opacity-100 visible"
                            : "max-h-0 opacity-0 invisible"
                    }`}
                >
                    <div className="px-4 pt-4 pb-6 flex flex-col items-center text-center space-y-4">
                        {navItems.map((item) => (
                            <>
                                <button
                                    key={item.id}
                                    onClick={() => handleNavClick(item.id)}
                                    className={`block w-full py-3 font-medium rounded-lg transition ${
                                        activePage === item.id
                                            ? "bg-yellow-50 text-yellow-600"
                                            : "text-gray-600 hover:bg-gray-50"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            </>
                        ))}
                        <div className="flex flex-col items-center space-x-4 space-y-2.5">
                            <a
                                href="/login"
                                className="text-gray-600 hover:text-yellow-600 font-bold transition px-4 py-2"
                            >
                                Masuk
                            </a>
                            <a
                                href="/register"
                                className="bg-[#EAB308] hover:bg-[#CA8A04] text-white px-6 py-2.5 rounded-full font-bold shadow-md transition transform hover:scale-105 flex items-center gap-2"
                            >
                                Daftar <ChevronRight size={16} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* CONTENT AREA */}
            <main className="flex-grow">
                {activePage === "home" && (
                    <HomePage navigateTo={handleNavClick} agendas={agendas} />
                )}
                {activePage === "about" && <AboutPage />}
                {activePage === "types" && <TypesPage />}
                {activePage === "pricing" && <PricingPage />}
                {activePage === "events" && (
                    <AgendaSection agendas={agendas} className="pt-32" />
                )}
                {activePage === "contacts" && <ContactsPage />}
            </main>

            {/* FOOTER */}
            <footer className="bg-gray-950 py-12 px-4 border-t border-gray-800 text-gray-500 text-sm">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <div
                            className="flex items-center gap-2 text-white cursor-pointer"
                            onClick={() => handleNavClick("home")}
                        >
                            <ApplicationLogo className="block h-8 w-auto text-yellow-600" />
                            <span className="font-bold text-lg tracking-wider">
                                SAINTARA
                            </span>
                        </div>
                        <p className="max-w-xs text-center md:text-left opacity-60">
                            Membantu setiap individu menemukan jati diri
                            terbaiknya melalui analisis karakter alami.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-gray-400">
                        <button
                            onClick={() => handleNavClick("about")}
                            className="hover:text-yellow-500 transition"
                        >
                            Tentang
                        </button>
                        <button
                            onClick={() => handleNavClick("pricing")}
                            className="hover:text-yellow-500 transition"
                        >
                            Produk
                        </button>
                        <button
                            onClick={() => handleNavClick("contacts")}
                            className="hover:text-yellow-500 transition"
                        >
                            Kontak
                        </button>
                        {/* <a
                            href="#"
                            className="hover:text-yellow-500 transition"
                        >
                            Privacy Policy
                        </a> */}
                    </div>

                    <div className="text-center md:text-right">
                        <p>
                            &copy; {new Date().getFullYear()} Saintara Tes
                            Karakter.
                        </p>
                        <div className="flex justify-center md:justify-end gap-4 mt-4">
                            {/* Ikon Sosial Media Dummy */}
                            <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-600 transition cursor-pointer">
                                <Users size={14} />
                            </div>
                            <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-yellow-600 transition cursor-pointer">
                                <Star size={14} />
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            <button
                type="button"
                onClick={scrollToTop}
                className={`fixed bottom-8 right-8 p-3 rounded-full bg-yellow-600 text-white shadow-lg transition-all duration-300 ease-in-out z-50 hover:bg-yellow-700 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 animate-bounce ${
                    isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10 pointer-events-none"
                }`}
                aria-label="Back to Top"
            >
                <ArrowUp className="w-6 h-6" />
            </button>
        </div>
    );
}
