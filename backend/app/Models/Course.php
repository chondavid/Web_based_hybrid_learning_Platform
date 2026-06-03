<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
class Course extends Model
{
    use HasFactory;
    # Mass assignable attributes
    protected $fillable = [

        'user_id',

        'title',
    
        'description',
    
        'category',
    
        'level',
    
        'price',
    
        'is_free',
    
        'thumbnail',
        
        'status'
    ];
    
    # Get the instructor (user) for this course
    public function user()
    {
        return $this->belongsTo(\App\Models\User::class);
    }

    # Get all lessons for this course
    public function lessons()
    {
        return $this->hasMany(\App\Models\Lesson::class);
    }

    

}
