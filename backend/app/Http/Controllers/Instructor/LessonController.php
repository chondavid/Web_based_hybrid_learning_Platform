<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Lesson;
use App\Models\Course;

class LessonController extends Controller
{

    # POST /api/instructor/course   s/{courseId}/lessons
    public function store(Request $request, Course $course)
    {
        // only instructor
        if (auth()->user()->role !== 'instructor') {

            return response()->json([
                'message' => 'Only instructors can add lessons'
            ], 403);
        }

        // only own course
        if ($course->user_id != auth()->id()) {

            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        // validate
        $request->validate([

            'title' => 'required',

            'content' => 'nullable',

            'video' => 'nullable|file|mimes:mp4,mov,avi',

            'order' => 'nullable|integer',

            'is_preview' => 'nullable|boolean',
        ]);

        // upload video
        $video = null;

        if ($request->hasFile('video')) {

            $video = $request->file('video')
                            ->store('lessons', 'public');
        }

        // create lesson
        $lesson = \App\Models\Lesson::create([

            'course_id' => $course->id,

            'title' => $request->title,

            'content' => $request->content,

            'video' => $video,

            'order' => $request->order ?? 1,

            'is_preview' => $request->is_preview ?? false,
        ]);

        return response()->json([

            'message' => 'Lesson created successfully',

            'lesson' => $lesson
        ]);
        }

    # GET /api/instructor/lessons/{id}
    public function show($id)
    {
        $lesson = \App\Models\Lesson::find($id);

        if (!$lesson) {
            return response()->json(['message' => 'Lesson not found'], 404);
        }

        return response()->json($lesson);
    }

        # GET /api/courses/{courseId}/lessons
        public function index($courseId)
    {
        $user = auth()->user();

        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        $course = Course::find($courseId);

        if (!$course) {
            return response()->json(['message' => 'Course not found'], 404);
        }

        // ✅ Instructor owner
        if ($course->user_id == $user->id) {
            return Lesson::where('course_id', $courseId)
                ->orderBy('order')
                ->get();
        }

        // ✅ Student enrolled
        $isEnrolled = \App\Models\Enrollment::where('user_id', $user->id)
            ->where('course_id', $courseId)
            ->exists();

        if ($isEnrolled) {
            return Lesson::where('course_id', $courseId)
                ->orderBy('order')
                ->get();
        }

        return response()->json([
            'message' => 'You must enroll first'
        ], 403);
    }
        # GET /api/instructor/my-courses
        public function myLessons()
        {
            $user = auth()->user();
        
            if (!$user) {
                return response()->json(['message' => 'Unauthenticated'], 401);
            }
        
            // ✅ lessons from instructor courses
            if ($user->role === 'instructor') {
                return Lesson::whereIn('course_id', function ($query) use ($user) {
                    $query->select('id')
                          ->from('courses')
                          ->where('user_id', $user->id);
                })->orderBy('order')->get();
            }
        
            // ✅ lessons from enrolled courses
            return Lesson::whereIn('course_id', function ($query) use ($user) {
                $query->select('course_id')
                      ->from('enrollments')
                      ->where('user_id', $user->id);
            })->orderBy('order')->get();
        }

        public function update(Request $request, $id)
        {
            $lesson = \App\Models\Lesson::findOrFail($id);

            return response()->json([
                'message' => 'Lesson updated successfully'
            ]);
        }
}