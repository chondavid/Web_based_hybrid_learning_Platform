<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\Enrollment;

class CourseController extends Controller
{

    public function index()
    {
        $courses = Course::latest()->get();
    
        return response()->json([
            'courses' => $courses
        ]);
    }
    
    public function store(Request $request) {
    
        /*
        |--------------------------------------------------------------------------
        | VALIDATION
        |--------------------------------------------------------------------------
        */
    
        $request->validate([
    
            'title' => 'required',
    
            'description' => 'required',
    
            'category' => 'required',
    
            'level' => 'required',
    
            'price' => 'required',
    
            'thumbnail' => 'required|image',
        ]);
    
        /*
        |--------------------------------------------------------------------------
        | STORE IMAGE
        |--------------------------------------------------------------------------
        */
    
        $thumbnail = $request
            ->file('thumbnail')
            ->store(
                'courses',
                'public'
            );
    
        /*
        |--------------------------------------------------------------------------
        | CREATE COURSE
        |--------------------------------------------------------------------------
        */
    
        $course = Course::create([
    
            'user_id' => auth()->id(),
    
            'title' => $request->title,
    
            'description' => $request->description,
    
            'category' => $request->category,
    
            'level' => $request->level,
    
            'price' => $request->price,
    
            'thumbnail' => $thumbnail,
    
            'is_free' => false,
    
            'status' => 'pending'
        ]);
    
        return response()->json([
    
            'message' =>
                'Course created successfully',
    
            'course' => $course
        ]);
    }

//     public function show($id)
//     {
//         $course = \App\Models\Course::find($id);

//         if (!$course) {
//             return response()->json([
//                 'message' => 'Course not found'
//             ], 404);
//         }
// //     $isEnrolled = \App\Models\Enrollment::where('user_id', auth()->id())
// //     ->where('course_id', $id)
// //     ->exists();

// // if (!$isEnrolled) {
// //     return response()->json([
// //         'message' => 'You must enroll first'
// //     ], 403);
// // }
//     $lessons = \App\Models\Lesson::where('course_id', $id)
//         ->orderBy('order')
//         ->get();

//     return response()->json([
//         'course' => $course,
//         'lessons' => $lessons
//     ]);
// }

public function show($id)
{
    $course = Course::with('lessons')

        ->find($id);

    if (!$course) {

        return response()->json([

            'message'
                => 'Course not found'

        ], 404);
    }

    return response()->json(
        $course
    );
}
        public function enroll($courseId)
        {
            $user = auth()->user();

            $exists = \App\Models\Enrollment::where('user_id', $user->id)
                ->where('course_id', $courseId)
                ->exists();

            if ($exists) {
                return response()->json([
                    'message' => 'Already enrolled'
                ]);
            }

            \App\Models\Enrollment::create([
                'user_id' => $user->id,
                'course_id' => $courseId,
            ]);

            return response()->json([
                'message' => 'Enrolled successfully'
            ]);
        }

        # GET /api/instructor/my-courses
        public function myCourses()
        {
            // only instructor
            if (auth()->user()->role !== 'instructor') {

                return response()->json([
                    'message' => 'Only instructors can access courses'
                ], 403);
            }

            $courses = \App\Models\Course::where(
                'user_id',
                auth()->id()
            )
            ->latest()
            ->get();

            return response()->json([
                'courses' => $courses
            ]);
        }

        public function destroy($id)
        {
            $course = \App\Models\Course::findOrFail($id);

            // security
            if ($course->user_id != auth()->id()) {

                abort(403);
            }

            $course->delete();

            return back()->with('success', 'Course deleted successfully');
        }
        // public function index($courseId)
        //     {
        //         $course = Course::with('lessons')->find($courseId);

        //         return response()->json($course);
        //     }
        public function coursesWithLessons()
        {
            $courses = \App\Models\Course::with('lessons')

                ->where('status', 'approved')

                ->latest()

                ->get();

            return response()->json([
                'courses' => $courses
            ]);
        }
        

        public function courseRequests()
        {
            // admin only
            if (auth()->user()->role !== 'admin') {

                return response()->json([
                    'message' => 'Unauthorized'
                ], 403);
            }

            $courses = \App\Models\Course::with('user')
                ->where('status', 'pending')
                ->latest()
                ->get();

            return response()->json([
                'courses' => $courses
            ]);
        }
        
        public function update(Request $request, $id)
    {
        /*
        |--------------------------------------------------------------------------
        | FIND COURSE
        |--------------------------------------------------------------------------
        */

        $course = Course::findOrFail($id);

        /*
        |--------------------------------------------------------------------------
        | VALIDATION
        |--------------------------------------------------------------------------
        */

        $request->validate([

            'title'       => 'sometimes|string',

            'description' => 'sometimes|string',

            'category'    => 'sometimes|string',

            'level'       => 'sometimes|string',

            'price'       => 'sometimes|numeric',

            'is_free'     => 'sometimes|boolean',

            'thumbnail'   => 'sometimes|image|mimes:jpg,jpeg,png|max:2048'
        ]);

        /*
        |--------------------------------------------------------------------------
        | UPDATE IMAGE
        |--------------------------------------------------------------------------
        */

        if ($request->hasFile('thumbnail')) {

            $thumbnail = $request
                ->file('thumbnail')
                ->store('courses', 'public');

            $course->thumbnail = $thumbnail;
        }

        /*
        |--------------------------------------------------------------------------
        | UPDATE DATA
        |--------------------------------------------------------------------------
        */

        $course->fill([

            'title'       => $request->title       ?? $course->title,

            'description' => $request->description ?? $course->description,

            'category'    => $request->category    ?? $course->category,

            'level'       => $request->level       ?? $course->level,

            'price'       => $request->price       ?? $course->price,

            'is_free'     => $request->is_free     ?? $course->is_free,
        ]);

        /*
        |--------------------------------------------------------------------------
        | SAVE
        |--------------------------------------------------------------------------
        */

        $course->save();

        /*
        |--------------------------------------------------------------------------
        | RESPONSE
        |--------------------------------------------------------------------------
        */

        return response()->json([

            'success' => true,

            'message' => 'Course updated successfully',

            'course'  => $course
        ], 200);
    }
}
