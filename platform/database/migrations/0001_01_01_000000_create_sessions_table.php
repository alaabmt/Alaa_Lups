<?php

use App\Database\Security;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Framework table. Holds only IDs in an encrypted payload, never PHI (V1 §5.2 point 3).
        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->uuid('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
        Security::grant('sessions', 'SELECT, INSERT, UPDATE, DELETE');
    }

    public function down(): void
    {
        Schema::dropIfExists('sessions');
    }
};
