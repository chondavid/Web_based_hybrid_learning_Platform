<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InstructorDocument extends Model
{
    protected $fillable = [
        'user_id',
        'certificate_url'
    ];
}
