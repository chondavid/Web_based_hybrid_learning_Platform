@extends('layouts.admin')

@section('content')

<div class="bg-white dark:bg-gray-800
            p-6 rounded-2xl shadow">

    {{-- HEADER --}}
    <div class="flex items-center justify-between mb-6">

        <div>

            <h2 class="text-2xl font-bold
                       text-gray-800 dark:text-white">

                Course Management

            </h2>

            <p class="text-gray-500 dark:text-gray-400 mt-1">

                Manage all courses

            </p>

        </div>

    </div>

    {{-- SUCCESS --}}
    @if(session('success'))

        <div class="bg-green-100 text-green-700
                    p-3 rounded-xl mb-4">

            {{ session('success') }}

        </div>

    @endif

    {{-- TABLE --}}
    <div class="overflow-x-auto">

        <table class="w-full text-left">

            {{-- HEAD --}}
            <thead>

                <tr class="border-b dark:border-gray-700">

                    <th class="p-3 dark:text-white">
                        Thumbnail
                    </th>

                    <th class="dark:text-white">
                        Title
                    </th>

                    <th class="dark:text-white">
                        Instructor
                    </th>

                    <th class="dark:text-white">
                        Category
                    </th>

                    <th class="dark:text-white">
                        Price
                    </th>

                    <th class="dark:text-white">
                        Status
                    </th>

                    <th class="dark:text-white">
                        Actions
                    </th>

                </tr>

            </thead>

            {{-- BODY --}}
            <tbody>

            @forelse($courses as $course)

                <tr class="border-b dark:border-gray-700">

                    {{-- IMAGE --}}
                    <td class="p-3">

                        <img
                            src="{{ asset('storage/' . $course->thumbnail) }}"
                            class="w-20 h-14 rounded-lg object-cover"
                        >

                    </td>

                    {{-- TITLE --}}
                    <td class="dark:text-white">

                        {{ $course->title }}

                    </td>

                    {{-- INSTRUCTOR --}}
                    <td class="dark:text-gray-300">

                        {{ $course->user->name }}

                    </td>

                    {{-- CATEGORY --}}
                    <td class="dark:text-gray-300">

                        {{ $course->category }}

                    </td>

                    {{-- PRICE --}}
                    <td class="dark:text-gray-300">

                        @if($course->is_free)

                            Free

                        @else

                            ${{ $course->price }}

                        @endif

                    </td>

                    {{-- STATUS --}}
                    <td>

                        @if($course->status == 'approved')

                            <span class="bg-green-100 text-green-700
                                         dark:bg-green-900 dark:text-green-300
                                         px-3 py-1 rounded-full text-sm">

                                Approved

                            </span>

                        @elseif($course->status == 'rejected')

                            <span class="bg-red-100 text-red-700
                                         dark:bg-red-900 dark:text-red-300
                                         px-3 py-1 rounded-full text-sm">

                                Rejected

                            </span>

                        @else

                            <span class="bg-yellow-100 text-yellow-700
                                         dark:bg-yellow-900 dark:text-yellow-300
                                         px-3 py-1 rounded-full text-sm">

                                Pending

                            </span>

                        @endif

                    </td>

                    {{-- ACTIONS --}}
                    <td class="flex gap-2 mt-4">

                        {{-- APPROVE --}}
                        <form method="POST"
                              action="{{ route('admin.courses.approve', $course->id) }}">

                            @csrf
                            @method('PATCH')

                            <button
                                class="bg-green-500 hover:bg-green-600
                                       text-white px-3 py-2 rounded-lg">

                                Approve

                            </button>

                        </form>

                        {{-- REJECT --}}
                        <form method="POST"
                              action="{{ route('admin.courses.reject', $course->id) }}">

                            @csrf
                            @method('PATCH')

                            <button
                                class="bg-yellow-500 hover:bg-yellow-600
                                       text-white px-3 py-2 rounded-lg">

                                Reject

                            </button>

                        </form>

                        {{-- DELETE --}}
                        <form method="POST"
                              action="{{ route('admin.courses.destroy', $course->id) }}">

                            @csrf
                            @method('DELETE')

                            <button
                                onclick="return confirm('Delete course?')"

                                class="bg-red-500 hover:bg-red-600
                                       text-white px-3 py-2 rounded-lg">

                                Delete

                            </button>

                        </form>

                    </td>

                </tr>

            @empty

                <tr>

                    <td colspan="7"
                        class="text-center py-10
                               text-gray-500 dark:text-gray-400">

                        No courses found

                    </td>

                </tr>

            @endforelse

            </tbody>

        </table>

    </div>

</div>

@endsection