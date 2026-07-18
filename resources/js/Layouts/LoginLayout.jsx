import { Link } from "@inertiajs/react";

export default function LoginLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-primary justify-center p-4">
            <div className="w-full max-w-4xl h-[85vh] bg-white shadow-2xl rounded-2xl overflow-hidden flex">
                {/* --- BAGIAN KIRI (GAMBAR) --- */}
                <div className="hidden md:block w-1/2 relative bg-gray-50">
                    <img
                        className="absolute inset-0 w-full h-full object-cover"
                        src="/images/login-images.png"
                        alt="Authentication"
                    />
                </div>

                {/* --- BAGIAN KANAN (FORM) --- */}
                <div className="w-full md:w-1/2 h-full overflow-y-auto p-8 bg-white">
                    <div className="flex flex-col items-center justify-center min-h-full">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
