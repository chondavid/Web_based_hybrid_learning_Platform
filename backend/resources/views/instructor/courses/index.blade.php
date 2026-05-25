@extends('layouts.admin')

@section('content')

<div class="bg-white dark:bg-gray-800
            p-6 rounded-2xl shadow">

    {{-- HEADER --}}
    <div class="flex items-center justify-between mb-6">

        <div>

            <h2 class="text-2xl font-bold
                       text-gray-800 dark:text-white">

                My Courses

            </h2>

            <p class="text-gray-500 dark:text-gray-400 mt-1">

                Manage your courses

            </p>

        </div>

        {{-- CREATE BUTTON --}}
        <a href="{{ route('instructor.courses.create') }}"
           class="bg-blue-600 hover:bg-blue-700
                  text-white px-5 py-3 rounded-xl">

            + Create Course

        </a>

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

                    <th class="p-3 text-gray-700 dark:text-gray-300">
                        Thumbnail
                    </th>

                    <th class="text-gray-700 dark:text-gray-300">
                        Title
                    </th>

                    <th class="text-gray-700 dark:text-gray-300">
                        Category
                    </th>

                    <th class="text-gray-700 dark:text-gray-300">
                        Price
                    </th>

                    <th class="text-gray-700 dark:text-gray-300">
                        Status
                    </th>

                    <th class="text-gray-700 dark:text-gray-300">
                        Action
                    </th>

                </tr>

            </thead>

            {{-- BODY --}}
            <tbody>

            @forelse($courses as $course)

                <tr class="border-b dark:border-gray-700
                           hover:bg-gray-50 dark:hover:bg-gray-700
                           transition">

                    {{-- THUMBNAIL --}}
                    <td class="p-3">

                        <img
                            src="{{ asset('storage/' . $course->thumbnail) }}"
                            class="w-20 h-14 rounded-lg object-cover"
                        >

                    </td>

                    {{-- TITLE --}}
                    <td class="text-gray-800 dark:text-white">

                        {{ $course->title }}

                    </td>

                    {{-- CATEGORY --}}
                    <td class="text-gray-600 dark:text-gray-300">

                        {{ $course->category }}

                    </td>

                    {{-- PRICE --}}
                    <td class="text-gray-600 dark:text-gray-300">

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

                        @elseif($course->status == 'pending')

                            <span class="bg-yellow-100 text-yellow-700
                                         dark:bg-yellow-900 dark:text-yellow-300
                                         px-3 py-1 rounded-full text-sm">

                                Pending

                            </span>

                        @elseif($course->status == 'rejected')

                            <span class="bg-red-100 text-red-700
                                         dark:bg-red-900 dark:text-red-300
                                         px-3 py-1 rounded-full text-sm">

                                Rejected

                            </span>

                        @else

                            <span class="bg-gray-100 text-gray-700
                                         dark:bg-gray-700 dark:text-gray-300
                                         px-3 py-1 rounded-full text-sm">

                                Draft

                            </span>

                        @endif

                    </td>

                    {{-- ACTION --}}
                    <td class="flex gap-2 mt-4">

                        {{-- DELETE --}}
                        <form method="POST"
                              action="{{ route('instructor.courses.destroy', $course->id) }}">

                            @csrf
                            @method('DELETE')

                            <button
                                onclick="return confirm('Delete this course?')"

                                class="bg-red-500 hover:bg-red-600
                                       text-white px-4 py-2 rounded-lg">

                                Delete

                            </button>

                        </form>

                    </td>

                </tr>

            @empty

                <tr>

                    <td colspan="6"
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