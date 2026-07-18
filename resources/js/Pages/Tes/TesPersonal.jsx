import BaseLayout from "@/Layouts/BaseLayout";
import { usePage, router } from "@inertiajs/react";
import { useState } from "react";
import InputTes from "@/Components/InputTes";
import TextInput from "@/Components/TextInput";
import PrimaryButton from "@/Components/PrimaryButton";
import GolDarahButton from "@/Components/GolDarahButton";
import Checkbox from "@/Components/Checkbox";
import DropdownTes from "@/Components/DropdownTes";
import InputLabel from "@/Components/InputLabel";
import FormCard from "@/Components/FormCard";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function TesPersonal() {
    const [nama_lengkap, setNamaLengkap] = useState("");
    const [nama_panggilan, setNamaPanggilan] = useState("");
    const [negara, setNegara] = useState("");
    const [kota, setKota] = useState("");
    const [no_telepon, setNoTelepon] = useState("");
    const [jenis_kelamin, setJenisKelamin] = useState("");
    const [tanggal_lahir, setTanggalLahir] = useState("");
    const [email, setEmail] = useState("");
    const [golongan_darah, setGolonganDarah] = useState(null);
    const [setuju, setSetuju] = useState(false);
    const {kode_token, kode_transaksi} = usePage().props;
    const buttons = ["A", "B", "AB", "O"];

    const jenisKelaminOption = ["Jenis Kelamin","laki-laki", "perempuan"]
    const handleSubmit = () => {
        router.post(route("tes.submit"), {
            nama_lengkap,
            nama_panggilan,
            negara,
            kota,
            no_telepon,
            jenis_kelamin,
            tanggal_lahir,
            email,
            golongan_darah,
        }, {
            onSuccess: () => {
            const pesan = encodeURIComponent(
                `Halo, saya ingin melakukan tes karakter dengan biodata berikut:\n\n`+ 
                `Nama Lengkap: ${nama_lengkap}\n`+
                `Nama Panggilan: ${nama_panggilan}\n`+
                `Negara: ${negara}\n`+
                `Jenis Kelamin: ${jenis_kelamin}\n`+
                `Tanggal Lahir: ${tanggal_lahir}\n`+
                `Golongan Darah: ${golongan_darah}\n\n\n`+
                `KODE TOKEN: ${kode_token}\n`+
                `KODE TRANSAKSI: ${kode_transaksi}\n`
            );
            console.log("PESAN:", pesan);
            router.get(route('tes.success'));
            window.open(`https://wa.me/6285150542662?text=${pesan}`);
        }});
    };

    return (
        <div>
        <div 
            className="flex fixed items-center ml-6 mt-6 p-2 px-3 bg-black rounded-full hover:scale-105 hover:shadow-black transition-all duration-150 ease-in hover:shadow-md"
            onClick = {()=>{router.get(route('dashboard'))}}
            >
            <IoMdArrowRoundBack className="w-6 h-6 mr-2 text-primary" />
            <p className="font-bold text-sm text-slate-300">BACK TO DASHBOARD</p>
        </div>
        <div className="h-screen flex justify-center items-center py-2 sm:py-0"> 
            <FormCard className="p-4 sm:p-16 pt-6 sm:pt-8 max-h-[90vh] overflow-auto w-11/12 max-w-3xl">
                <div className="flex justify-center mb-5">
                    <h1 className="font-bold">Detail Personal Anda</h1>
                </div>
                <div className="flex flex-wrap justify-center gap-x-1 gap-y-2">
                    <InputTes
                        placeholder="Nama lengkap"
                        value={nama_lengkap}
                        onChange={(e) => setNamaLengkap(e.target.value)}
                    ></InputTes>
                    <InputTes
                        placeholder="Nama panggilan"
                        value={nama_panggilan}
                        onChange={(e) => setNamaPanggilan(e.target.value)}
                    ></InputTes>
                    <InputTes
                        placeholder="Negara"
                        value={negara}
                        onChange={(e) => setNegara(e.target.value)}
                    ></InputTes>
                    <InputTes
                        placeholder="Kota"
                        value={kota}
                        onChange={(e) => setKota(e.target.value)}
                    ></InputTes>
                    <InputTes
                        placeholder="No Telepon"
                        value={no_telepon}
                        onChange={(e) => setNoTelepon(e.target.value)}
                    ></InputTes>
                    <DropdownTes
                        value={jenis_kelamin}
                        options={jenisKelaminOption}
                        className="w-[65%] sm:w-[48%]"
                        onChange={(e) => setJenisKelamin(e.target.value)}
                    ></DropdownTes>
                </div>
                <div className="mt-2">
                    <InputLabel className="mt-5">Tanggal Lahir</InputLabel>
                    <TextInput 
                        type="date" 
                        className="w-full border border-5 mt-2"
                        onChange={(e) => setTanggalLahir(e.target.value)}
                    ></TextInput>
                </div>
                <div className="flex justify-center my-3">
                    <h2 className="font-bold">Golongan Darah</h2>
                </div>
                <div className="flex justify-center gap-4">
                    {buttons.map((label) => (
                        <GolDarahButton
                            key={label}
                            active={golongan_darah === label}
                            onClick={() => setGolonganDarah(label)}
                        >
                            {label}
                        </GolDarahButton>
                    ))}
                </div>
                <div className="flex justify-center mt-6 mb-5">
                    <InputTes
                        placeholder="email"
                        width="w-full"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    ></InputTes>
                </div>
                <div className="flex mb-2">
                    <Checkbox 
                        className="mr-2"
                        checked={setuju}
                        onChange={(e) => setSetuju(e.target.checked)}
                        ></Checkbox>
                    <p className="text-xs">
                        Dengan melanjutkan , saya menyetujui bahwa data saya di
                        gunakan sesuai kebijakan privasi SAINTARA
                    </p>
                </div>
                <hr className="mb-2 text-black"></hr>
                <div className="flex justify-center">
                    <PrimaryButton
                    type="button"
                    className="flex justify-center w-[40%] rounded-full"
                    onClick={handleSubmit}
                    disabled={!setuju}
                    >
                    SELESAI
                    </PrimaryButton>
                </div>
            </FormCard>
        </div>
        </div>
    );
}
