<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('instructor_profiles', function (Blueprint $table) {

            $table->string('profile_image')->nullable();
        
            $table->string('education')->nullable();
        
            $table->string('occupation')->nullable();
        
            $table->string('certificate')->nullable();
        
            $table->string('linkedin')->nullable();
        
            $table->string('github')->nullable();
        
        });
    }

    public function down(): void
    {
        Schema::table('instructor_profiles', function (Blueprint $table) {

            $table->dropColumn([
                'youtube',
            ]);
        });
    }
};
