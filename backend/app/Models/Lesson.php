<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    protected $fillable = [

        'course_id',
    
        'title',
    
        'content',
    
        'video',
    
        'order',
    
        'is_preview',
    ];
    
    public function course()
    {
        return $this->belongsTo(\App\Models\Course::class);
    }

    public function lessons()
    {
        return $this->hasMany(Lesson::class)->orderBy('order');
    }
}
