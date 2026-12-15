<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number', 40)->unique();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('organization_name', 160);
            $table->string('contact_name', 120);
            $table->string('contact_email', 160);
            $table->string('clearance_reference', 120);
            $table->text('shipping_destination');
            $table->string('payment_method', 80)->default('Wire Escrow / Defense LC');
            $table->text('notes')->nullable();
            $table->string('status', 40)->default('pending_review');
            $table->decimal('total_amount', 16, 2);
            $table->timestamps();

            $table->index(['user_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
