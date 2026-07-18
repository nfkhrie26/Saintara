<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Services\TesPersonalService;
use App\Services\TokenService;
use App\Models\Transaksi;
use App\Models\TokenModel;
use App\Models\BiodataTes;
use Illuminate\Http\Request; 
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;
use Exception;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class TesPersonalController extends Controller
{
    public function generateTesPersonal(): Response|RedirectResponse 
    {
        try {
            $tesPersonalService = new TesPersonalService(Auth::id());

            $tesPersonalService->generateTes();

            $noTokenDihapus = TokenModel::where('user_id', Auth::id())->where('status', TRUE)->first();
            $transaksi = TokenModel::where('no_token', $noTokenDihapus->no_token)->first();
            

            return Inertia::render('Tes/TesPersonal', [
                'status' => 'tes telah disubmit',
                'kode_token' => $noTokenDihapus->no_token,
                'kode_transaksi' => $transaksi->no_transaksi
            ]);

        } catch (Exception $e) {
            Log::error("Gagal generate tes personal: " . $e->getMessage());
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    }

    public function submitTesPersonal(TokenService $tokenService, Request $request): Response|RedirectResponse 
    {
        $tesPersonalService = new TesPersonalService(Auth::id());

        try{
            $biodata = $request->all();

            $tesPersonalService->submitTes($biodata);
            $noTokenDihapus= $tokenService->inactiveToken();

            $request->session()->put('tes_selesai', true);
            return redirect()->route('tes.success');
        } catch (Exception $e){
            Log::error("Gagal submit tes personal: " . $e->getMessage());
            return back()->withErrors(['message' => $e->getMessage()]);
        }
    }
    public function tesSuccess(){
        return inertia::render('Tes/TesSuccess',[
            'type' => 'tes'
        ]);
    }

    public function clearTesSession(Request $request){
        // Hapus session flag tes
        $request->session()->forget('tes_selesai');

        // Redirect ke dashboard
        return redirect()->route('dashboard');
    }
    public function tesHistory(Request $request){
        $search = $request->input('search');
        $field = $request->input('field');
        $direction = $request->input('direction', 'desc');

        // Query builder dasar
        $query = BiodataTes::where('user_id', Auth::id());

        // SEARCHING
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama_lengkap', 'ILIKE', "%{$search}%")
                ->orWhere('nama_panggilan', 'ILIKE', "%{$search}%")
                ->orWhere('tanggal_lahir', 'ILIKE', "%{$search}%")
                ->orWhere('golongan_darah', 'ILIKE', "%{$search}%");
            });
        }

        // SORTING
        switch ($field) {
            case 'nama_lengkap':
                $query->orderBy('nama_lengkap', $direction);
                break;
            case 'nama_panggilan':
                $query->orderBy('nama_panggilan', $direction);
                break;
            case 'tanggal_lahir':
                $query->orderBy('tanggal_lahir', $direction);
                break;
            default:
                $query->orderBy('golongan_darah', $direction);
                break;
        }

        // PAGINATE + TRANSFORM DATA UNTUK INERTIA
        $biodata = $query->paginate(10)
            ->withQueryString()
            ->through(fn($b) => [
                'nama_lengkap' => $b->nama_lengkap,
                'nama_panggilan' => $b->nama_panggilan,
                'tanggal_lahir' => $b->tanggal_lahir,
                'golongan_darah' => $b->golongan_darah,
            ]);

        return Inertia::render('Peserta/RiwayatTes', [
            'biodata' => $biodata
        ]);
    }

}
