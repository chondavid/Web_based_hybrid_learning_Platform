<?php

namespace App\Http\Controllers;

use App\Models\Enrollment;

use Illuminate\Http\Request;

class EnrollmentController extends Controller
{

    /*
    |--------------------------------------------------------------------------
    | ENROLL COURSE
    |--------------------------------------------------------------------------
    */

    public function enroll($courseId)
    {

        $user = auth()->user();

        /*
        |--------------------------------------------------------------------------
        | CHECK ALREADY ENROLLED
        |--------------------------------------------------------------------------
        */

        $exists = Enrollment::where(

            'user_id',
            $user->id

        )

        ->where(

            'course_id',
            $courseId

        )

        ->exists();

        if ($exists) {

            return response()->json([

                'message'
                    => 'Already enrolled'

            ], 400);
        }

        /*
        |--------------------------------------------------------------------------
        | CREATE ENROLLMENT
        |--------------------------------------------------------------------------
        */

        Enrollment::create([

            'user_id'
                => $user->id,

            'course_id'
                => $courseId
        ]);

        return response()->json([

            'message'
                => 'Enroll success'

        ]);
    }
}