<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;

class AdminCourseController extends Controller
{
    // all courses
    public function index()
    {
        $courses = Course::latest()->get();

        return view('admin.courses.index', compact('courses'));
    }

    // approve
    public function approve($id)
    {
        // admin only
        if (auth()->user()->role !== 'admin') {

            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        $course = \App\Models\Course::findOrFail($id);

        // update status
        $course->status = 'approved';

        $course->save();

        // refresh data
        $course->refresh();

        return response()->json([

            'message' => 'Course approved successfully',

            'course' => $course
        ]);
    }

    // reject
    public function reject($id)
    {
        $course = Course::findOrFail($id);

        $course->update([
            'status' => 'rejected'
        ]);

        return back()->with('success', 'Course rejected');
    }

    // delete
    public function destroy($id)
    {
        $course = Course::findOrFail($id);

        $course->delete();

        return back()->with('success', 'Course deleted');
    }

    public function pending()
    {
        $courses = \App\Models\Course::where(
            'status',
            'pending'
        )->latest()->get();

        return view(
            'admin.courses.pending',
            compact('courses')
        );
    }

    public function pendingCourses()
    {
        // admin only
        if (auth()->user()->role !== 'admin') {

            return response()->json([
                'message' => 'Unauthorized'
            ], 403);
        }

        $courses = \App\Models\Course::where(
            'status',
            'pending'
        )
        ->latest()
        ->get();

        return response()->json([
            'courses' => $courses
        ]);
    }

    
}