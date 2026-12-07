<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cafes', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('area')->index();       // kecamatan
            $table->string('kelurahan')->index();  // detail asli
            $table->decimal('rating', 2, 1)->default(4.5);
            $table->string('price', 50);
            $table->json('vibes');
            $table->string('emoji', 10);
            $table->string('c1', 7);
            $table->string('c2', 7);
            $table->unsignedSmallInteger('open')->default(8);
            $table->unsignedSmallInteger('close')->default(22);
            $table->text('menu');
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cafes');
    }
};