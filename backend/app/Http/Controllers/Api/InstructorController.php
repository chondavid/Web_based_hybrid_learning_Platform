<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;

class InstructorController extends Controller
{
    public function apply(Request $request)
{
    $request->validate([
        'profile_image' => 'required|image',
        'bio' => 'required',
        'experience' => 'required',
        'skills' => 'required',
        'certificate' => 'required|image',
    ]);

    $user = auth()->user();

    // ❌ block if pending or approved already exists
    $existing = \App\Models\InstructorProfile::where('user_id', $user->id)
        ->whereIn('status', ['pending', 'approved'])
        ->first();

    if ($existing) {

        return response()->json([
            'message' => 'You already have pending or approved request.'
        ], 400);
    }
    // ✅ upload profile image
    $profileImage = $request->file('profile_image')
                            ->store('profiles', 'public');

    // ✅ upload certificate
    $certificate = $request->file('certificate')
                           ->store('certificates', 'public');

    // ✅ save to database
    \App\Models\InstructorProfile::create([
        'user_id' => auth()->id(),

        'profile_image' => $profileImage,

        'bio' => $request->bio,
        'experience' => $request->experience,
        'skills' => $request->skills,

        'education' => $request->education,
        'occupation' => $request->occupation,

        'certificate' => $certificate,

        'linkedin' => $request->linkedin,
        'github' => $request->github,
        'portfolio' => $request->portfolio,

        'status' => 'pending',
    ]);

    return response()->json([
        'message' => 'Instructor request submitted - waiting for approval.'
    ]);
}
    public function store(Request $request)
        {
            return response()->json(['message' => 'Course created']);
        }
}