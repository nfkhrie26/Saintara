<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Services\TokenService;
use App\Services\GiftService;
use App\Models\GiftModel;
use App\Models\User;
use App\Models\Transaksi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Http; // WAJIB IMPORT INI
use Illuminate\Support\Facades\DB; // WAJIB IMPORT INI

class GiftController extends Controller
{
    private $penerima_id;
    private $pengirim_id;
    private $jumlah_token;
    private $message;
    public $tokenPrice;

    public function __construct()
    {
    }

    public function giftForm()
    {
        return inertia::render('Users/gift/GiftForm', [
            'gift' => true
        ]);
    }

    public function submitGift(Request $request)
    {
        $request->validate([
            'email_penerima' => ['required', 'email', 'exists:users,email'],
            'jumlah_token' => 'required|integer|min:1',
            'message' => 'nullable|string'
        ]);

        $pengirim_id = Auth::id();
        $penerima = User::where('email', $request->email_penerima)->first();

        $giftService = new GiftService();

        $result = $giftService->transaksiGift(
            pengirim_id: $pengirim_id,
            penerima_id: $penerima->id,
            message: $request->message,
            jumlah_token: $request->jumlah_token
        );

        return redirect()
            ->route('dashboard')
            ->with('status', $result['message']);

    }



    public function pengirimGiftHistory(Request $request)
    {
        $search = $request->input('search');
        $field = $request->input('field');
        $direction = $request->input('direction', 'desc');

        $baseQuery = GiftModel::with('penerima')
            ->select('gift.*')
            ->where('pengirim_id', Auth::id());

        $totalTokenKeluar = GiftModel::where('pengirim_id', Auth::id())
            ->sum('jumlah_token');

        if ($search) {
            $baseQuery->where(function ($q) use ($search) {

                // cari user penerima
                $q->whereExists(function ($sub) use ($search) {
                    $sub->select(DB::raw(1))
                        ->from('users')
                        ->whereRaw('users.id = CAST(gift.penerima_id AS BIGINT)')
                        ->where(function ($userQ) use ($search) {
                            $userQ->where('nama_lengkap', 'ILIKE', "%{$search}%")
                                ->orWhere('email', 'ILIKE', "%{$search}%");
                        });
                })

                // cari message
                ->orWhere('message', 'ILIKE', "%{$search}%")

                // cari jumlah token
                ->orWhere(DB::raw('CAST(jumlah_token AS TEXT)'), 'ILIKE', "%{$search}%");
            });
        }

        switch ($field) {

            case 'email_penerima':
                $baseQuery
                    ->join('users', 'users.id', '=', DB::raw('CAST(gift.penerima_id AS BIGINT)'))
                    ->orderBy('users.email', $direction);
                break;

            case 'nama_penerima':
            case 'nama_lengkap':
                $baseQuery
                    ->join('users', 'users.id', '=', DB::raw('CAST(gift.penerima_id AS BIGINT)'))
                    ->orderBy('users.nama_lengkap', $direction);
                break;

            case 'jumlah_token':
                $baseQuery->orderBy('gift.jumlah_token', $direction);
                break;

            default:
                $baseQuery->orderBy('gift.created_at', $direction);
                break;
        }

        // Pagination + mapping
        $gift = $baseQuery->paginate(10)
            ->withQueryString()
            ->through(fn($item) => [
                'id' => $item->id,
                'email_user' => $item->penerima->email ?? 'User Terhapus',
                'nama_user' => $item->penerima->nama_lengkap ?? 'User Terhapus',
                'jumlah_token' => $item->jumlah_token,
                'message' => $item->message,
                'created_at' => $item->created_at->format('d M Y'),
            ]);

        return Inertia::render('Peserta/RiwayatGift', [
            'gift' => $gift,
            'jenis' => 'gift_keluar',
            'total_token_keluar' => $totalTokenKeluar,
            'filters' => [
                'search' => $search ?? '',
                'field' => $field,
                'direction' => $direction,
            ]
        ]);
    }

    public function penerimaGiftHistory(Request $request)
    {
        $search = $request->input('search');
        $field = $request->input('field');
        $direction = $request->input('direction', 'desc');

        $baseQuery = GiftModel::with('pengirim')
            ->select('gift.*')
            ->where('penerima_id', Auth::id());

        $totalTokenMasuk = GiftModel::where('penerima_id', Auth::id())
            ->sum('jumlah_token');

        if ($search) {
            $baseQuery->where(function ($q) use ($search) {

                // cari user pengirim
                $q->whereExists(function ($sub) use ($search) {
                    $sub->select(DB::raw(1))
                        ->from('users')
                        ->whereRaw('users.id = CAST(gift.pengirim_id AS BIGINT)')
                        ->where(function ($userQ) use ($search) {
                            $userQ->where('nama_lengkap', 'ILIKE', "%{$search}%")
                                ->orWhere('email', 'ILIKE', "%{$search}%");
                        });
                })

                ->orWhere('message', 'ILIKE', "%{$search}%")

                ->orWhere(DB::raw('CAST(jumlah_token AS TEXT)'), 'ILIKE', "%{$search}%");
            });
        }

        switch ($field) {

            case 'email_pengirim':
                $baseQuery
                    ->join('users', 'users.id', '=', DB::raw('CAST(gift.pengirim_id AS BIGINT)'))
                    ->orderBy('users.email', $direction);
                break;

            case 'nama_pengirim':
            case 'nama_lengkap':
                $baseQuery
                    ->join('users', 'users.id', '=', DB::raw('CAST(gift.pengirim_id AS BIGINT)'))
                    ->orderBy('users.nama_lengkap', $direction);
                break;

            case 'jumlah_token':
                $baseQuery->orderBy('gift.jumlah_token', $direction);
                break;

            default:
                $baseQuery->orderBy('gift.created_at', $direction);
                break;
        }

        // Pagination + mapping
        $gift = $baseQuery->paginate(10)
            ->withQueryString()
            ->through(fn($item) => [
                'id' => $item->id,
                'email_user' => $item->pengirim->email ?? 'User Terhapus',
                'nama_user' => $item->pengirim->nama_lengkap ?? 'User Terhapus',
                'jumlah_token' => $item->jumlah_token,
                'message' => $item->message,
                'created_at' => $item->created_at->format('d M Y'),
            ]);

        return Inertia::render('Peserta/RiwayatGift', [
            'gift' => $gift,
            'jenis' => 'gift_masuk',
            'total_token_masuk' => $totalTokenMasuk,
            'filters' => [
                'search' => $search ?? '',
                'field' => $field,
                'direction' => $direction,
            ]
        ]);
    }
}