<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
class UserController extends Controller
{
    public function requestInstructor(Request $request)
    {
        $user = \Illuminate\Support\Facades\Auth::user();

        // ❗ already instructor
        if ($user->role === 'instructor') {
            return back()->with('error', 'You are already an instructor');
        }

        // ❗ already pending
        if ($user->instructor_status === 'pending') {
            return back()->with('error', 'Request already submitted');
        }

        // ❗ already approved
        if ($user->instructor_status === 'approved') {
            return back()->with('error', 'Already approved');
        }

        $user->instructor_status = 'pending';
        $user->save();

        return back()->with('success', 'Request submitted');
    }

    
}
