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
    Schema::table('courses', function (Blueprint $table) {

        $table->string('category')->nullable();

        $table->enum('level', [
            'beginner',
            'intermediate',
            'advanced'
        ])->default('beginner');

        $table->enum('status', [
            'draft',
            'pending',
            'approved',
            'rejected'
        ])->default('draft');

        $table->integer('duration')->nullable();

        $table->integer('students_count')->default(0);

    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
