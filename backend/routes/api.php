<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use App\Models\Course;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Api\InstructorController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\AdminCourseController;
use App\Http\Controllers\Instructor\CourseController;
use App\Http\Controllers\Instructor\LessonController;
use App\Http\Controllers\Api\ForgotPasswordController;

/*
|--------------------------------------------------------------------------
| AUTH ROUTES
|--------------------------------------------------------------------------
*/

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

# Forgot Password
Route::post(
    '/forgot-password',
    [ForgotPasswordController::class, 'forgotPassword']
);

Route::post(
    '/reset-password',
    [ForgotPasswordController::class, 'resetPassword']
);

// RESEND VERIFY EMAIL
Route::middleware('auth:sanctum')->post(
    '/email/resend',
    function (Request $request) {

        if ($request->user()->hasVerifiedEmail()) {

            return response()->json([
                'message' => 'Already verified'
            ], 400);
        }

        $request->user()
                ->sendEmailVerificationNotification();

        return response()->json([
            'message' => 'Verification link sent'
        ]);
    }
);

/*
|--------------------------------------------------------------------------
| AUTH USER
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->get(
    '/me',
    function (Request $request) {
        return $request->user();
    }
);

/*
|--------------------------------------------------------------------------
| PUBLIC COURSES
|--------------------------------------------------------------------------
*/


Route::get(
    '/courses-with-lessons',
    [CourseController::class, 'coursesWithLessons']
);

Route::get(
    '/courses/{course}/lessons',
    [LessonController::class, 'index']
);

/*
|--------------------------------------------------------------------------
| STUDENT ENROLLMENT
|--------------------------------------------------------------------------
*/

Route::middleware('auth:sanctum')->post(
    '/courses/{course}/enroll',
    [CourseController::class, 'enroll']
);

/*
|--------------------------------------------------------------------------
| INSTRUCTOR ROUTES
|--------------------------------------------------------------------------
*/



Route::get('/courses', function () {

    return Course::where(
        'status',
        'approved'
    )->latest()->get();

});

Route::middleware('auth:sanctum')
    ->prefix('instructor')
    ->group(function () {

        /*
        |--------------------------------------------------------------------------
        | APPLY INSTRUCTOR
        |--------------------------------------------------------------------------
        */

        Route::post(
            '/apply',
            [InstructorController::class, 'apply']
        );

        /*
        |--------------------------------------------------------------------------
        | COURSES
        |--------------------------------------------------------------------------
        */

        Route::post(

            'courses',

            [CourseController::class, 'store']
        );

        Route::get(
            '/courses',
            [CourseController::class, 'myCourses']
        );


        Route::put(
            '/courses/{id}',
            [CourseController::class, 'update']
        );
        
        /*
        |--------------------------------------------------------------------------
        | LESSONS
        |--------------------------------------------------------------------------
        */

        Route::post(
            '/courses/{course}/lessons',
            [LessonController::class, 'store']
        );

        Route::get(
            '/lessons/{id}',
            [LessonController::class, 'show']
        );

        Route::get(
            '/my-lessons',
            [LessonController::class, 'myLessons']
        );
    });

    Route::get(
        '/approved-courses',
        function () {

            return \App\Models\Course::where(
                'status',
                'approved'
            )->get();
        }
    );

    /*
    |--------------------------------------------------------------------------
    | UPDATE ROUTES
    |--------------------------------------------------------------------------
    */

    Route::middleware('auth:sanctum')->group(function () {

    

    Route::put(
        '/lessons/{id}',
        [LessonController::class, 'update']
    );
});

// Route::put(
//         '/courses/{id}',
//         [CourseController::class, 'update']
//     );
/*
|--------------------------------------------------------------------------
| ADMIN ROUTES
|--------------------------------------------------------------------------
*/

Route::middleware([
    'auth:sanctum',
    'is_admin'
])
->prefix('admin')
->group(function () {

    /*
    |--------------------------------------------------------------------------
    | INSTRUCTOR REQUESTS
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/requests',
        [AdminController::class, 'requests']
    );

    Route::post(
        '/approve/{id}',
        [AdminController::class, 'approve']
    );

    Route::post(
        '/reject/{id}',
        [AdminController::class, 'reject']
    );

    /*
    |--------------------------------------------------------------------------
    | COURSE REQUESTS
    |--------------------------------------------------------------------------
    */

    Route::get(
        '/course-requests',
        [AdminCourseController::class, 'pendingCourses']
    );

    Route::patch(
        '/courses/{id}/approve',
        [AdminCourseController::class, 'approve']
    );


    
});