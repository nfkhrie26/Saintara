import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-primary pt-6 sm:justify-center sm:pt-0">
            {/* <div>
                <Link href="/">
                    <ApplicationLogo className="h-20 w-20 fill-current text-gray-500" />
                </Link>
            </div> */}

            <div className="w-full sm:max-w-4xl sm:max-h-[1140px] mt-6 px-6 py-4 bg-white shadow-md overflow-hidden sm:rounded-lg">
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="hidden md:block">
                        <img
                            className="w-full h-full object-cover"
                            src="/images/login-images.png"
                            alt="Authentication"
                        />
                    </div>
                    <div className="">{children}</div>
                </div>
            </div>
        </div>
    );
}
