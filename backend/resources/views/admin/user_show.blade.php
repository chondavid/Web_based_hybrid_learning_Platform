@extends('layouts.admin')

@section('content')

<div class="bg-white p-6 rounded-xl shadow w-96 ">

    <h2 class="text-lg font-bold mb-4">User Profile</h2>

    <div class="space-y-2">
        <img src="{{ asset('storage/' . $user->profile_image) }}"
        class="w-24 h-24 rounded-full object-cover">
        <p><strong>Name:</strong> {{ $user->name }}</p>

        <p><strong>Email:</strong> {{ $user->email }}</p>

        <p>
            <strong>Role:</strong>
            <span class="px-2 py-1 bg-blue-100 text-blue-600 rounded">
                {{ $user->role }}
            </span>
        </p>

        <p>
            <strong>Status:</strong>
            <span class="px-2 py-1 bg-green-100 text-green-600 rounded">
                {{ $user->instructor_status }}
            </span>
        </p>

    </div>

    <a href="{{ route('admin.instructor.requests') }}"
       class="inline-block mt-4 text-blue-500">
        ← Back
    </a>

</div>

@endsection