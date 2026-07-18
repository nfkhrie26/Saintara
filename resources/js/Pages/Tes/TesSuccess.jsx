import SecondaryButton from "@/Components/SecondaryButton";
import { usePage } from "@inertiajs/react";
import { router } from "@inertiajs/react";
import { PiCheckFatThin } from "react-icons/pi";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function TesSuccess({ type }) {
    const title = type === "tes" ? "TES BERHASIL" : "HADIAH TELAH DIKIRIM";

    const desc =
        type === "tes"
            ? "Kami telah mencatat biodata tes anda"
            : "Kami telah mengirimkan hadiah kepada email yang anda tuju";

    return (
        <div className="h-screen flex justify-center items-center">
            <div>
                <div className="w-36 h-36 mx-auto bg-primary border-solid border-4 border-black rounded-full flex justify-center items-center">
                    <PiCheckFatThin className="w-20 h-20" />
                </div>
                <h1 className="font-bold text-3xl py-3 flex justify-center">
                    {title}
                </h1>
                <p className="flex justify-center">{desc}</p>
                <div className="flex justify-center mt-8">
                    <SecondaryButton
                        className="hover:scale-110 hover:shadow-md hover:shadow-black focus:scale-100 focus:shadow-black focus:shadow-sm"
                        onClick={() => {
                            router.get(route("dashboard"));
                        }}
                    >
                        <IoMdArrowRoundBack className="w-6 h-6" />
                        <p className="mx-2">KEMBALI KE DASHBOARD</p>
                    </SecondaryButton>
                </div>
            </div>
        </div>
    );
}
