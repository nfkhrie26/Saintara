<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transaksi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->string('deskripsi_layanan')->nullable(); // Ditambahkan untuk mengganti Polymorphic Relation
            $table->string('kode_pesanan_pg')->unique()->nullable()->comment('Order ID dari Midtrans/Xendit');
            $table->string('id_transaksi_pg')->unique()->nullable()->comment('Transaction ID dari PG');
            $table->string('metode_pembayaran')->nullable();
            $table->string('kode_pembayaran')->nullable()->comment('VA Number, QR String, atau kode retail');
            $table->string('nama_vendor')->nullable();
            $table->decimal('jumlah_bruto', 12, 2);
            $table->decimal('biaya_admin', 12, 2)->default(0);
            $table->decimal('jumlah_bersih', 12, 2)->nullable();
            $table->string('status_transaksi')->default('pending')->index();
            $table->timestamp('waktu_kadaluarsa')->nullable();
            $table->timestamp('waktu_dibayar')->nullable();
            $table->json('respons_pg_mentah')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaksi');
    }
};