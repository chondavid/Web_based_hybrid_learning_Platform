<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;

use App\Models\Lesson;

use App\Models\Course;

use App\Models\Enrollment;

class LessonController extends Controller
{

    /*
    |--------------------------------------------------------------------------
    | STORE LESSON
    |--------------------------------------------------------------------------
    | POST /api/instructor/courses/{course}/lessons
    |--------------------------------------------------------------------------
    */

    public function store(
        Request $request,
        Course $course
    ) {

        /*
        |--------------------------------------------------------------------------
        | ONLY INSTRUCTOR
        |--------------------------------------------------------------------------
        */

        if (
            auth()->user()->role
            !== 'instructor'
        ) {

            return response()->json([

                'message'
                    => 'Only instructors can add lessons'

            ], 403);
        }

        /*
        |--------------------------------------------------------------------------
        | ONLY OWNER COURSE
        |--------------------------------------------------------------------------
        */

        if (
            $course->user_id
            != auth()->id()
        ) {

            return response()->json([

                'message'
                    => 'Unauthorized'

            ], 403);
        }

        /*
        |--------------------------------------------------------------------------
        | VALIDATE
        |--------------------------------------------------------------------------
        */

        $request->validate([

            'title'
                => 'required',

            'content'
                => 'nullable',

            'video'
                => 'nullable|file|mimes:mp4,mov,avi',

            'order'
                => 'nullable|integer',

            'is_preview'
                => 'nullable|boolean',
        ]);

        /*
        |--------------------------------------------------------------------------
        | UPLOAD VIDEO
        |--------------------------------------------------------------------------
        */

        $video = null;

        if (
            $request->hasFile('video')
        ) {

            $video = $request

                ->file('video')

                ->store(
                    'lessons',
                    'public'
                );
        }

        /*
        |--------------------------------------------------------------------------
        | CREATE LESSON
        |--------------------------------------------------------------------------
        */

        $lesson = Lesson::create([

            'course_id'
                => $course->id,

            'title'
                => $request->title,

            'content'
                => $request->content,

            'video'
                => $video,

            'order'
                => $request->order ?? 1,

            'is_preview'
                => $request->is_preview ?? false,
        ]);

        return response()->json([

            'message'
                => 'Lesson created successfully',

            'lesson'
                => $lesson
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | SHOW SINGLE LESSON
    |--------------------------------------------------------------------------
    | GET /api/instructor/lessons/{id}
    |--------------------------------------------------------------------------
    */

    public function show($id)
    {

        $lesson =
            Lesson::find($id);

        if (!$lesson) {

            return response()->json([

                'message'
                    => 'Lesson not found'

            ], 404);
        }

        return response()->json(
            $lesson
        );
    }

    /*
    |--------------------------------------------------------------------------
    | GET LESSONS BY COURSE
    |--------------------------------------------------------------------------
    | GET /api/courses/{courseId}/lessons
    |--------------------------------------------------------------------------
    */

    public function index($courseId)
    {

        $user =
            auth()->user();

        /*
        |--------------------------------------------------------------------------
        | FIND COURSE
        |--------------------------------------------------------------------------
        */

        $course =
            Course::find($courseId);

        if (!$course) {

            return response()->json([

                'message'
                    => 'Course not found'

            ], 404);
        }

        /*
        |--------------------------------------------------------------------------
        | FREE PREVIEW LESSONS
        |--------------------------------------------------------------------------
        */

        $previewLessons = Lesson::where(

            'course_id',

            $courseId

        )

        ->where(

            'is_preview',

            true

        )

        ->orderBy('order')

        ->get();

        /*
        |--------------------------------------------------------------------------
        | GUEST USER
        |--------------------------------------------------------------------------
        */

        if (!$user) {

            return response()->json([
                'preview_lessons'
                    => $previewLessons
            ]);
        }

        /*
        |--------------------------------------------------------------------------
        | INSTRUCTOR OWNER
        |--------------------------------------------------------------------------
        */

        if (
            $course->user_id
            == $user->id
        ) {

            return Lesson::where(

                'course_id',

                $courseId

            )

            ->orderBy('order')

            ->get();
        }

        /*
        |--------------------------------------------------------------------------
        | STUDENT ENROLLED
        |--------------------------------------------------------------------------
        */

        $isEnrolled = Enrollment::where(

            'user_id',

            $user->id

        )

        ->where(

            'course_id',

            $courseId

        )

        ->exists();

        if ($isEnrolled) {

            return Lesson::where(

                'course_id',

                $courseId

            )

            ->orderBy('order')

            ->get();
        }

        /*
        |--------------------------------------------------------------------------
        | ONLY PREVIEW LESSONS
        |--------------------------------------------------------------------------
        */

        return response()->json([

            'message'
                => 'You must enroll first',

            'preview_lessons'
                => $previewLessons

        ], 403);
    }

    /*
    |--------------------------------------------------------------------------
    | MY LESSONS
    |--------------------------------------------------------------------------
    | GET /api/instructor/my-lessons
    |--------------------------------------------------------------------------
    */

    public function myLessons()
    {

        $user =
            auth()->user();

        if (!$user) {

            return response()->json([

                'message'
                    => 'Unauthenticated'

            ], 401);
        }

        /*
        |--------------------------------------------------------------------------
        | INSTRUCTOR LESSONS
        |--------------------------------------------------------------------------
        */

        if (
            $user->role
            === 'instructor'
        ) {

            return Lesson::whereIn(

                'course_id',

                function ($query) use ($user) {

                    $query->select('id')

                        ->from('courses')

                        ->where(
                            'user_id',
                            $user->id
                        );
                }
            )

            ->orderBy('order')

            ->get();
        }

        /*
        |--------------------------------------------------------------------------
        | STUDENT ENROLLED LESSONS
        |--------------------------------------------------------------------------
        */

        return Lesson::whereIn(

            'course_id',

            function ($query) use ($user) {

                $query->select('course_id')

                    ->from('enrollments')

                    ->where(
                        'user_id',
                        $user->id
                    );
            }
        )

        ->orderBy('order')

        ->get();
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE LESSON
    |--------------------------------------------------------------------------
    | PUT /api/instructor/lessons/{id}
    |--------------------------------------------------------------------------
    */

    public function update(
        Request $request,
        $id
    ) {

        $lesson =
            Lesson::findOrFail($id);

        /*
        |--------------------------------------------------------------------------
        | ONLY OWNER
        |--------------------------------------------------------------------------
        */

        if (
            $lesson->course->user_id
            != auth()->id()
        ) {

            return response()->json([

                'message'
                    => 'Unauthorized'

            ], 403);
        }

        /*
        |--------------------------------------------------------------------------
        | VALIDATE
        |--------------------------------------------------------------------------
        */

        $request->validate([

            'title'
                => 'required',

            'content'
                => 'nullable',

            'video'
                => 'nullable|file|mimes:mp4,mov,avi',

            'order'
                => 'nullable|integer',

            'is_preview'
                => 'nullable|boolean',
        ]);

        /*
        |--------------------------------------------------------------------------
        | UPDATE VIDEO
        |--------------------------------------------------------------------------
        */

        if (
            $request->hasFile('video')
        ) {

            $video = $request

                ->file('video')

                ->store(
                    'lessons',
                    'public'
                );

            $lesson->video = $video;
        }

        /*
        |--------------------------------------------------------------------------
        | UPDATE LESSON
        |--------------------------------------------------------------------------
        */

        $lesson->update([

            'title'
                => $request->title,

            'content'
                => $request->content,

            'order'
                => $request->order,

            'is_preview'
                => $request->is_preview,
        ]);

        return response()->json([

            'message'
                => 'Lesson updated successfully',

            'lesson'
                => $lesson
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE LESSON
    |--------------------------------------------------------------------------
    | DELETE /api/instructor/lessons/{id}
    |--------------------------------------------------------------------------
    */

    public function destroy($id)
    {

        $lesson =
            Lesson::findOrFail($id);

        /*
        |--------------------------------------------------------------------------
        | ONLY OWNER
        |--------------------------------------------------------------------------
        */

        if (
            $lesson->course->user_id
            != auth()->id()
        ) {

            return response()->json([

                'message'
                    => 'Unauthorized'

            ], 403);
        }

        $lesson->delete();

        return response()->json([

            'message'
                => 'Lesson deleted successfully'
        ]);
    }
}