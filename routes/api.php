<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MidtransCallbackController;
use App\Http\Controllers\MidtransUnifiedController;
use App\Http\Controllers\GiftController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Di sini Anda dapat mendaftarkan rute API untuk aplikasi Anda.
|
*/

Route::post('/payment/webhook', [App\Http\Controllers\PaymentController::class, 'webhook']);
Route::post('/payment/webhookbeli', [App\Http\Controllers\TokenController::class, 'webhook']);
Route::post('/payment/webhookadmin', [App\Http\Controllers\AdminPaymentController::class, 'webhook']);
Route::get('/payment/check-status/{externalId}', [App\Http\Controllers\PaymentController::class, 'checkStatus']);
Route::post('/webhook/xendit', [GiftController::class, 'webhook']);