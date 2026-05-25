<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InstructorProfile extends Model
{
    protected $fillable = [
        'user_id',
        'profile_image',
        'bio',
        'experience',
        'skills',
        'education',
        'occupation',
        'certificate',
        'linkedin',
        'github',
        'status',
        'approved_at',
    ];

    // ✅ relation with user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}