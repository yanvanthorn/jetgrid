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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('category_id')->constrained()->cascadeOnDelete();
            $table->string('name', 160);
            $table->string('slug', 160)->unique();
            $table->string('sku', 64)->unique();
            $table->string('manufacturer', 120);
            $table->string('origin_country', 80);
            $table->decimal('unit_price', 15, 2);
            $table->unsignedInteger('stock_quantity')->default(0);
            $table->string('availability_status', 40)->default('in_stock');
            $table->string('clearance_tier', 60)->default('Commercial Export');
            $table->string('summary', 240);
            $table->text('description');
            $table->string('image_url', 255);
            $table->boolean('is_featured')->default(false);
            $table->json('specs')->nullable();
            $table->timestamps();

            $table->index(['category_id', 'availability_status']);
            $table->index('is_featured');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
