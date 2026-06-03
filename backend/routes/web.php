<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Auth\WebAuthController;
use  App\Http\Controllers\Instructor\CourseController;
use App\Http\Controllers\Admin\AdminCourseController;
use App\Models\User;
use Illuminate\Foundation\Auth\EmailVerificationRequest;

Route::get('/', function () {
    return redirect('/login');
});

# EMAIL VERIFICATION
Route::get('/email/verify/{id}/{hash}', function ($id, $hash) {

    $user = User::find($id);

    if (!$user) {
        return 'User not found';
    }

    // CHECK HASH
    if (!hash_equals(
        sha1($user->getEmailForVerification()),
        $hash
    )) {

        return 'Invalid verification link';
    }

    // VERIFY EMAIL
    if (!$user->hasVerifiedEmail()) {

        $user->markEmailAsVerified();
    }

    return 'Email verified successfully';

})->name('verification.verify');


Route::get(
    '/approved-courses',
    function () {

        return \App\Models\Course::where(
            'status',
            'approved'
        )->get();
    }
);

Route::get('/login', [WebAuthController::class, 'showLogin'])->name('login');
Route::post('/login', [WebAuthController::class, 'login']);

Route::middleware(['auth','isAdmin'])->prefix('admin')->group(function () {

    Route::get('/dashboard', [AdminController::class, 'dashboard'])
        ->name('admin.dashboard');

    Route::get('/users', [AdminController::class, 'users'])
        ->name('admin.users');

    Route::get('/instructor-requests', [AdminController::class, 'instructorRequests'])
        ->name('admin.instructor.requests');

    Route::patch('/instructor/{id}/approve', [AdminController::class, 'approveInstructor'])
        ->name('admin.instructor.approve');

    Route::patch('/instructor/{id}/reject', [AdminController::class, 'rejectInstructor'])
        ->name('admin.instructor.reject');
        
    Route::patch('/users/{id}/toggle-status', [AdminController::class, 'toggleStatus'])
        ->name('admin.users.toggle');
        
    Route::delete('/users/{id}', [AdminController::class, 'destroy'])
        ->name('admin.users.destroy');

    Route::post('/logout', [WebAuthController::class, 'logout'])
        ->name('logout');
        
    Route::get('/users/{id}', [AdminController::class, 'showUser'])
        ->name('admin.users.show');
        
    Route::get('/instructor/{id}', [AdminController::class, 'showInstructor'])
        ->name('admin.instructor.show');
    

        Route::get('/courses',
        [AdminCourseController::class, 'index'])
        ->name('admin.courses.index');

    Route::patch('/courses/{id}/approve',
        [AdminCourseController::class, 'approve'])
        ->name('admin.courses.approve');

    Route::patch('/courses/{id}/reject',
        [AdminCourseController::class, 'reject'])
        ->name('admin.courses.reject');

    Route::delete('/courses/{id}',
        [AdminCourseController::class, 'destroy'])
        ->name('admin.courses.destroy');

});

Route::middleware(['auth'])->prefix('instructor')->group(function () {

    Route::get('/courses/create', [CourseController::class, 'create'])
        ->name('instructor.courses.create');

    Route::post('/courses', [CourseController::class, 'store'])
        ->name('instructor.courses.store');

    Route::get('/courses', [CourseController::class, 'index'])
        ->name('instructor.courses.index');
    
    Route::delete('/courses/{id}', [CourseController::class, 'destroy'])
        ->name('instructor.courses.destroy');
        
    Route::get(
            '/admin/course-requests',
            [AdminCourseController::class, 'pending']
        )->name('admin.courses.pending');
    
});