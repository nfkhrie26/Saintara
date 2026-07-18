<?php

namespace App\Services;

use Xendit\Configuration;
use Xendit\Invoice\InvoiceApi;
use Xendit\XenditSdkException;

class XenditService
{
    public function __construct()
    {
        // Mengatur API Key untuk SDK v7
        $apiKey = env('XENDIT_API_KEY'); // Pastikan .env menggunakan nama XENDIT_API_KEY
        if (!$apiKey) {
            // Fallback jika nama key di .env berbeda (misal: XENDIT_SECRET_KEY)
            $apiKey = env('XENDIT_SECRET_KEY');
        }

        if (!$apiKey) {
            throw new \Exception("API Key Xendit tidak ditemukan di .env");
        }

        Configuration::setXenditKey($apiKey);
    }

    // Method ini harus menerima 4 parameter sesuai yang dipanggil di Controller
    public function createInvoice($externalId, $amount, $payerEmail, $description)
    {
        // Parameter v7 (camelCase keys)
        $params = [
            'external_id' => $externalId,
            'amount' => $amount,
            'payer_email' => $payerEmail,
            'description' => $description,
            'invoice_duration' => 86400, // 24 jam
            'currency' => 'IDR',

        ];

        try {
            $invoiceApi = new InvoiceApi();
            $result = $invoiceApi->createInvoice($params);
            return json_decode(json_encode($result), true);

        } catch (XenditSdkException $e) {
            return [
                'error' => true,
                'message' => $e->getMessage(),
            ];
        } catch (\Exception $e) {
            return [
                'error' => true,
                'message' => $e->getMessage()
            ];
        }
    }
}