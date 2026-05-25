@extends('layouts.admin')

@section('content')

<div class="bg-white dark:bg-gray-800
            p-6 rounded-xl shadow
            dark:border-gray-700 transition">

    {{-- TITLE --}}
    <h2 class="text-lg font-bold mb-4
               text-gray-800 dark:text-white">

        Instructor Requests

    </h2>

    <table class="w-full text-left">

        {{-- TABLE HEAD --}}
        <thead>

            <tr class="border-b dark:border-gray-700">

                <th class="p-2 text-gray-700 dark:text-gray-300">
                    Profile
                </th>

                <th class="text-gray-700 dark:text-gray-300">
                    Name
                </th>

                <th class="text-gray-700 dark:text-gray-300">
                    Email
                </th>

                <th class="text-gray-700 dark:text-gray-300">
                    Status
                </th>

                <th class="text-gray-700 dark:text-gray-300">
                    Action
                </th>

            </tr>

        </thead>

        {{-- TABLE BODY --}}
        <tbody>

        @forelse($requests as $request)

            <tr class="border-b dark:border-gray-700
                       hover:bg-gray-50 dark:hover:bg-gray-700
                       transition">

                {{-- PROFILE IMAGE --}}
                <td class="p-2">

                    @if($request->profile_image)

                        <img
                            src="{{ asset('storage/' . $request->profile_image) }}"
                            class="w-14 h-14 rounded-full object-cover"
                        >

                    @else

                        <div class="w-14 h-14 rounded-full bg-gray-200 dark:bg-gray-600"></div>

                    @endif

                </td>

                {{-- NAME --}}
                <td class="text-gray-800 dark:text-white font-medium">

                    {{ $request->user->name }}

                </td>

                {{-- EMAIL --}}
                <td class="text-gray-600 dark:text-gray-300">

                    {{ $request->user->email }}

                </td>

                {{-- STATUS --}}
                <td>

                    <span class="bg-yellow-100 text-yellow-700
                                 dark:bg-yellow-900 dark:text-yellow-300
                                 px-2 py-1 rounded text-sm">

                        {{ $request->status }}

                    </span>

                </td>

                {{-- ACTIONS --}}
                <td class="flex gap-2 mt-3">

                    {{-- APPROVE --}}
                    <form method="POST"
                          action="{{ route('admin.instructor.approve', $request->id) }}">

                        @csrf
                        @method('PATCH')

                        <button class="bg-green-500 hover:bg-green-600
                                       text-white px-3 py-1 rounded transition">

                            Approve

                        </button>

                    </form>

                    {{-- REJECT --}}
                    <form method="POST"
                          action="{{ route('admin.instructor.reject', $request->id) }}">

                        @csrf
                        @method('PATCH')

                        <button class="bg-red-500 hover:bg-red-600
                                       text-white px-3 py-1 rounded transition">

                            Reject

                        </button>

                    </form>

                    {{-- VIEW --}}
                    <a href="{{ route('admin.instructor.show', $request->id) }}"
                       class="bg-blue-500 hover:bg-blue-600
                              text-white px-3 py-1 rounded transition">

                        View

                    </a>

                </td>

            </tr>

        @empty

            <tr>

                <td colspan="5"
                    class="text-center py-6
                           text-gray-500 dark:text-gray-400">

                    No instructor requests

                </td>

            </tr>

        @endforelse

        </tbody>

    </table>

</div>

@endsection