@extends('layouts.admin')

@section('content')

<div class="bg-white dark:bg-gray-800
            p-6 rounded-2xl shadow">

    <h2 class="text-2xl font-bold mb-6
               text-gray-800 dark:text-white">

        Create Course

    </h2>

    @if(session('success'))

        <div class="bg-green-100 text-green-700
                    p-3 rounded mb-4">

            {{ session('success') }}

        </div>

    @endif

    <form method="POST"
          action="{{ route('instructor.courses.store') }}"
          enctype="multipart/form-data"
          class="space-y-4">

        @csrf

        {{-- TITLE --}}
        <input
            type="text"
            name="title"
            placeholder="Course title"

            class="w-full border dark:border-gray-600
                   dark:bg-gray-700 dark:text-white
                   rounded-xl px-4 py-3"
        >

        {{-- DESCRIPTION --}}
        <textarea
            name="description"
            placeholder="Course description"

            class="w-full border dark:border-gray-600
                   dark:bg-gray-700 dark:text-white
                   rounded-xl px-4 py-3 h-32"></textarea>

        {{-- CATEGORY --}}
        <input
            type="text"
            name="category"
            placeholder="Category"

            class="w-full border dark:border-gray-600
                   dark:bg-gray-700 dark:text-white
                   rounded-xl px-4 py-3"
        >

        {{-- LEVEL --}}
        <select
            name="level"

            class="w-full border dark:border-gray-600
                   dark:bg-gray-700 dark:text-white
                   rounded-xl px-4 py-3">

            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>

        </select>

        {{-- PRICE --}}
        <input
            type="number"
            name="price"
            placeholder="Price"

            class="w-full border dark:border-gray-600
                   dark:bg-gray-700 dark:text-white
                   rounded-xl px-4 py-3"
        >

        {{-- THUMBNAIL --}}
        <input
            type="file"
            name="thumbnail"

            class="w-full border dark:border-gray-600
                   dark:bg-gray-700 dark:text-white
                   rounded-xl px-4 py-3"
        >

        {{-- BUTTON --}}
        <button
            class="bg-blue-600 hover:bg-blue-700
                   text-white px-6 py-3 rounded-xl">

            Create Course

        </button>

    </form>

</div>

@endsection