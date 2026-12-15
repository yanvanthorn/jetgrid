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
        Schema::table('users', function (Blueprint $table) {
            $table->string('organization', 160)->nullable()->after('email');
            $table->string('clearance_level', 60)->default('Standard Commercial')->after('organization');
            $table->boolean('is_admin')->default(false)->after('clearance_level');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['organization', 'clearance_level', 'is_admin']);
        });
    }
};
