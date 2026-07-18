<?php

use App\Http\Controllers\KeuanganController;
use App\Http\Controllers\MidtransCallbackController;
use App\Http\Controllers\AdminPaymentController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\MidtransUnifiedController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TokenController;
use App\Http\Controllers\TesPersonalController;
use App\Http\Controllers\TesInstansiController;
use App\Http\Controllers\PesertaController;
use App\Http\Controllers\DashboardController;

use App\Http\Controllers\UserController;
use App\Http\Controllers\GiftController;
use App\Http\Controllers\AgendaController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Models\Agenda;
use Inertia\Inertia;

// Route Utama (Welcome)
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        // Ambil data agenda, urutkan dari yang terdekat
        'agendas' => Agenda::query()
            ->orderBy('tanggal_acara', 'asc')
            ->take(6)
            ->get()
            ->map(function ($agenda) {
                return [
                    'id' => $agenda->id,
                    'title' => $agenda->judul,
                    'description' => $agenda->deskripsi,
                    'location' => $agenda->lokasi,
                    'event_date' => $agenda->tanggal_acara->format('d M Y'),
                    'day' => $agenda->tanggal_acara->format('d'),
                    'month' => $agenda->tanggal_acara->format('M'),
                    'image_url' => $agenda->image ? asset($agenda->image) : null,
                ];
            }),
    ]);
});


Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified', 'check.payment'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    // Route::get('/payment-admin', [AdminPaymentController::class, 'demo'])->name('payment.admin');
    // Route::post('/payment-admin/create', [AdminPaymentController::class, 'create'])->name('payment.admin.create');
    // Route::get('/payment-admin/check-status/{externalId}', [AdminPaymentController::class, 'checkStatus'])->name('payment.admin.check_status');


    Route::post('/peserta', [TesInstansiController::class, 'submitTesInstansi'])->name('submit-tes-instansi');

    Route::get('/GiftForm', [GiftController::class, 'giftForm'])->name('GiftForm');
    Route::get('/personal-pengirim-gift-history', [GiftController::class, 'pengirimGiftHistory'])->name('personal.pengirim.gift.history');
    Route::get('/personal-penerima-gift-history', [GiftController::class, 'penerimaGiftHistory'])->name('personal.penerima.gift.history');
    //hasil-tes
    Route::get('/hasil-tes', [PesertaController::class, 'hasil'])
        ->name('peserta.hasil');
    Route::get('/peserta', [PesertaController::class, 'peserta'])
        ->name('peserta.peserta');

    Route::get('/generate-personal-tes', [TesPersonalController::class, 'generateTesPersonal'])->name('tes.generate-personal');
    Route::post('/tes-submit', [TesPersonalController::class, 'submitTesPersonal'])->name('tes.submit');
    Route::get('/personal-tes-history', [TesPersonalController::class, 'tesHistory'])->name('personal.tes.history');

    // Halaman Sukses
    Route::get('/tes-success', [TesPersonalController::class, 'tesSuccess'])->name('tes.success');

    // Route untuk tombol "Kembali ke Dashboard" (membersihkan session dulu)
    Route::post('/tes-clear', [TesPersonalController::class, 'ClearTesSession'])->name('tes.clear');


    // Route Profile 
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Route CRUD Admin/Super Admin
    Route::get('/users', [UserController::class, 'index'])->name('users.index');
    Route::patch('/users/{user}', [UserController::class, 'update'])->name('users.update');
    Route::post('/users', [UserController::class, 'store'])->name('users.store');
    Route::post('/admin-users', [UserController::class, 'storeAdmin'])->name('admin-users.store');
    Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');

    // Route Token & Submit Tes (Yang Anda tambahkan)
    Route::post('/purchase-token', [TokenController::class, 'demo'])->name('token.purchase');
    Route::post('/tes-submit', [TesPersonalController::class, 'submitTesPersonal'])->name('tes.submit');
    Route::post('/submit-gift', [GiftController::class, 'submitGift'])->name('gift.submit');

    // --- RUTE KEUANGAN & TRANSAKSI MIDTRANS ---

    // Rute Dashboard Keuangan Anda
    Route::get('/keuangan', [KeuanganController::class, 'index'])->name('keuangan.index');

    Route::get('/payment/demo/{role}', [PaymentController::class, 'demo'])->name('payment.demo');
    Route::get('/payment-dashboard/demo', [TokenController::class, 'demo'])->name('paymentDashboard.demo');
    Route::post('/payment/create', [PaymentController::class, 'create'])->name('payment.create');
    Route::get('/payment/check-status/{externalId}', [PaymentController::class, 'checkStatus'])
        ->name('payment.check_status');

    Route::get('/menu-agendas', [AgendaController::class, 'index'])->name('agendas.index');
    Route::post('/menu-agendas', [AgendaController::class, 'store'])->name('agendas.store');
    Route::patch('/menu-agendas/{agenda}', [AgendaController::class, 'update'])->name('agendas.update');
    Route::delete('/menu-agendas/{agenda}', [AgendaController::class, 'destroy'])->name('agendas.destroy');
});

// Route tanpa Auth
Route::get('/FormTes', function () {
    return Inertia::render('Tes/FormTes');
});

require __DIR__ . '/auth.php';