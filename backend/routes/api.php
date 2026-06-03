<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use App\Models\Course;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\EnrollmentController;
use App\Http\Controllers\Api\InstructorController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\AdminCourseController;
use App\Http\Controllers\Instructor\CourseController;
use App\Http\Controllers\Instructor\LessonController;
use App\Http\Controllers\Api\ForgotPasswordController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Auth\GoogleController;

/*
|--------------------------------------------------------------------------
| AUTH ROUTES
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

#
Route::get(

    '/auth/google',

    [GoogleController::class, 'redirect']
);

Route::get(

    '/auth/google/callback',

    [GoogleController::class, 'callback']
);

Route::get('/test-ssl', function () {
    return [
        'curl.cainfo' => ini_get('curl.cainfo'),
        'openssl.cafile' => ini_get('openssl.cafile'),
    ];
});
# my Ernrollments
Route::middleware('auth:sanctum')

    ->get(

        '/my-enrollments',

        function () {

            return \App\Models\Enrollment::where(

                'user_id',

                auth()->id()

            )->get();
        }
    );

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

Route::middleware('auth:sanctum')

    ->group(function () {

        Route::get(

            '/me',

            [ProfileController::class,
            'me']
        );

        Route::put(

            '/profile',

            [ProfileController::class,
            'update']
        );

        Route::post(

            '/profile/avatar',

            [ProfileController::class,
            'uploadAvatar']
        );

        Route::put(

            '/profile/password',

            [ProfileController::class,
            'changePassword']
        );
    });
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

Route::middleware('auth:sanctum')

    ->post(

        '/enroll/{courseId}',

        [EnrollmentController::class, 'enroll']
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

        #   
        Route::put('/courses/{id}', [CourseController::class, 'update']);
        
        /*
        |--------------------------------------------------------------------------
        | LESSONS
        |--------------------------------------------------------------------------
        */

       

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

    Route::delete('/users/{id}', [AdminController::class, 'destroy'])
        ->name('destroy');

    
        Route::get(
            '/courses/{id}',
            [CourseController::class, 'show']
        );
    
    });

    Route::get(

        '/courses/{id}',
    
        [CourseController::class, 'show']
    );

    Route::middleware('auth:sanctum')

    ->group(function () {

        /*
        |--------------------------------------------------------------------------
        | ADD LESSON
        |--------------------------------------------------------------------------
        */

        Route::post(

            '/courses/{course}/lessons',

            [LessonController::class, 'store']
        );
    });

