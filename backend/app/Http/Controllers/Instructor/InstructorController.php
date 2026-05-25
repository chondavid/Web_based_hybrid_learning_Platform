<?php

namespace App\Http\Controllers\Instructor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\InstructorProfile;
use App\Models\InstructorDocument;

class InstructorController extends Controller
{
//     public function apply(Request $request)
// {
//     $user = auth()->user();

//     // Validate
//     $request->validate([
//         'bio' => 'required',
//         'experience' => 'required',
//         'skills' => 'required',
//         'certificate_url' => 'required'
//     ]);

//     // Save profile
//     InstructorProfile::create([
//         'user_id' => $user->id,
//         'bio' => $request->bio,
//         'experience' => $request->experience,
//         'skills' => $request->skills
//     ]);

//     // Save certificate
//     InstructorDocument::create([
//         'user_id' => $user->id,
//         'certificate_url' => $request->certificate_url
//     ]);

//     // Update user
//     $user->role = 'instructor';
//     $user->instructor_status = 'pending';
//     $user->save();

//     return response()->json([
//         'message' => 'Application submitted. Waiting for approval.'
//     ]);
// }
}
