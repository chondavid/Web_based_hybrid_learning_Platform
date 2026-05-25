<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Enrollment;
use App\Models\Course;

class EnrollmentController extends Controller
{
    public function enroll($courseId)
    {
        $user = auth()->user();

        // ❌ Only student
        if ($user->role !== 'student') {
            return response()->json([
                'message' => 'Only students can enroll'
            ], 403);
        }

        // ❌ Course not found
        $course = Course::find($courseId);
        if (!$course) {
            return response()->json([
                'message' => 'Course not found'
            ], 404);
        }

        // ❌ Prevent duplicate
        $exists = Enrollment::where('user_id', $user->id)
            ->where('course_id', $courseId)
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Already enrolled'
            ], 400);
        }

        // ✅ Create enrollment
        Enrollment::create([
            'user_id' => $user->id,
            'course_id' => $courseId
        ]);

        return response()->json([
            'message' => 'Enrolled successfully'
        ]);
    }
}
