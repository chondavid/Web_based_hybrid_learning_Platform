<?php

namespace App\Http\Controllers\Admin;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\InstructorProfile;
use App\Models\User;
use App\Models\Course;

class AdminController extends Controller
{
    
    public function dashboard()
    {
        $users = User::count();

        $students = User::where('role', 'student')->count();

        $instructors = User::where('role', 'instructor')->count();

        $pendingRequests = InstructorProfile::where('status', 'pending')->count();

        $courses = Course::count();

        return view('admin.dashboard', compact(
            'users',
            'students',
            'instructors',
            'pendingRequests',
            'courses'
        ));
    }

    public function users(Request $request)
        {
            $query = User::query();

            // 🔍 SEARCH
            if ($request->search) {

                $query->where(function ($q) use ($request) {

                    $q->where('name', 'like', '%' . $request->search . '%')
                    ->orWhere('email', 'like', '%' . $request->search . '%');

                });
            }
            
            

            // 🎓 ROLE FILTER
            if ($request->role) {

                $query->where('role', $request->role);
            }

            // 🚦 STATUS FILTER
            if ($request->status) {

                $query->where('status', $request->status);
            }

            $users = $query->latest()->get();

            return view('admin.users', compact('users'));
        }

        // ✅ Instructor Requests
        public function instructorRequests()
        {
            $requests = InstructorProfile::with('user')
                ->where('status', 'pending')
                ->get();

            return view('admin.instructor_requests', compact('requests'));
    }

    // ✅ Approve Instructor
    public function approveInstructor($id)
    {
        $profile = InstructorProfile::findOrFail($id);

        $profile->status = 'approved';
        $profile->approved_at = now();
        $profile->save();

        $user = $profile->user;
        $user->role = 'instructor';
        $user->save();

        return back()->with('success', 'Instructor approved');
    }

    // ✅ Reject Instructor
    public function rejectInstructor($id)
    {
        $profile = InstructorProfile::findOrFail($id);

        $profile->status = 'rejected';
        $profile->save();

        $user = $profile->user;
        $user->role = 'student';
        $user->save();

        return back()->with('success', 'Instructor rejected');
    }

    public function showInstructor($id)
    {
        $profile = \App\Models\InstructorProfile::with('user')
                    ->findOrFail($id);

        return view('admin.show_instructor', compact('profile'));
    }

    public function toggleStatus($id)
    {
        $user = \App\Models\User::findOrFail($id);

        // ❌ prevent admin blocking self
        if ($user->id === auth()->id()) {

            return back()->with('error', 'You cannot block yourself.');
        }

        // toggle status
        $user->status = $user->status === 'active'
            ? 'blocked'
            : 'active';

        $user->save();

        return back()->with('success', 'User status updated.');
    }
    


    public function destroy($id)
    {
        $user = User::findOrFail($id);

        $user->delete();

        return view('admin.users');
    }

    
};