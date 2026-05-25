@extends('layouts.admin')

@section('content')


{{-- STATS --}}
<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 dark:text-white">

    {{-- USERS --}}
    <a href="{{ route('admin.users') }}"
       class="bg-white  dark:bg-gray-800
              rounded-2xl shadow-sm p-6 border
              dark:border-gray-700 
              hover:shadow-xl hover:-translate-y-1
              transition duration-300 block">

        <div class="flex items-center justify-between">

            <div>

                <p class="text-gray-800 dark:text-white font-medium">
                    Total Users
                </p>

                <h2 class="text-3xl font-bold text-gray-800 dark:text-white">
                    {{ $users }}
                </h2>

            </div>

            <div class="w-14 h-14 rounded-xl
                        bg-blue-100 dark:bg-blue-900
                        flex items-center justify-center">

                <svg class="w-7 h-7 text-blue-600 dark:text-blue-300"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24">

                    <path stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M17 20h5V4H2v16h5m10 0v-2a4 4 0 00-4-4H9a4 4 0 00-4 4v2m12 0H7m10-10a4 4 0 11-8 0 4 4 0 018 0z"/>

                </svg>

            </div>

        </div>

    </a>

    {{-- STUDENTS --}}
    <a href="{{ route('admin.users') }}"
       class="bg-white dark:bg-gray-800
              rounded-2xl shadow-sm p-6 border
              dark:border-gray-700
              hover:shadow-xl hover:-translate-y-1
              transition duration-300 block">

        <div class="flex items-center justify-between">

            <div>

                <p class="text-gray-800 dark:text-white font-medium">
                    Students
                </p>

                <h2 class="text-3xl font-bold text-gray-800 dark:text-white">
                    {{ $students }}
                </h2>

            </div>

            <div class="w-14 h-14 rounded-xl
                        bg-green-100 dark:bg-green-900
                        flex items-center justify-center">

                <svg class="w-7 h-7 text-green-600 dark:text-green-300"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24">

                    <path stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422A12.083 12.083 0 0112 20.055a12.083 12.083 0 01-6.16-9.477L12 14z"/>

                </svg>

            </div>

        </div>

    </a>

    {{-- INSTRUCTORS --}}
    <a href="{{ route('admin.users') }}"
       class="bg-white dark:bg-gray-800
              rounded-2xl shadow-sm p-6 border
              dark:border-gray-700
              hover:shadow-xl hover:-translate-y-1
              transition duration-300 block">

        <div class="flex items-center justify-between">

            <div>

                <p class="text-gray-800 dark:text-white font-medium">
                    Instructors
                </p>

                <h2 class="text-3xl font-bold text-gray-800 dark:text-white">
                    {{ $instructors }}
                </h2>

            </div>

            <div class="w-14 h-14 rounded-xl
                        bg-purple-100 dark:bg-purple-900
                        flex items-center justify-center">

                <svg class="w-7 h-7 text-purple-600 dark:text-purple-300"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24">

                    <path stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422A12.083 12.083 0 0112 20.055a12.083 12.083 0 01-6.16-9.477L12 14z"/>

                </svg>

            </div>

        </div>

    </a>

    {{-- PENDING REQUESTS --}}
    <a href="{{ route('admin.instructor.requests') }}"
       class="bg-white dark:bg-gray-800
              rounded-2xl shadow-sm p-6 border
              dark:border-gray-700
              hover:shadow-xl hover:-translate-y-1
              transition duration-300 block">

        <div class="flex items-center justify-between">

            <div>

                <p class="text-gray-500 dark:text-white text-sm mb-2">
                    Pending Requests
                </p>

                <h2 class="text-3xl font-bold text-gray-800 dark:text-white">
                    {{ $pendingRequests }}
                </h2>

            </div>

            <div class="w-14 h-14 rounded-xl
                        bg-yellow-100 dark:bg-yellow-900
                        flex items-center justify-center">

                <svg class="w-7 h-7 text-yellow-600 dark:text-yellow-300"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24">

                    <path stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>

                </svg>

            </div>

        </div>

    </a>

    {{-- COURSES --}}
    <a href="#"
       class="bg-white dark:bg-gray-800
              rounded-2xl shadow-sm p-6 border
              dark:border-gray-700
              hover:shadow-xl hover:-translate-y-1
              transition duration-300 block">

        <div class="flex items-center justify-between">

            <div>

                <p class="text-gray-500 dark:text-white text-sm mb-2">
                    Total Courses
                </p>

                <h2 class="text-3xl font-bold text-gray-800 dark:text-white">
                    {{ $courses }}
                </h2>

            </div>

            <div class="w-14 h-14 rounded-xl
                        bg-red-100 dark:bg-red-900
                        flex items-center justify-center">

                <svg class="w-7 h-7 text-red-600 dark:text-red-300"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24">

                    <path stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 6.253v13m0-13C10.832 5.483 9.246 5 7.5 5S4.168 5.483 3 6.253v13C4.168 18.483 5.754 18 7.5 18s3.332.483 4.5 1.253m0-13C13.168 5.483 14.754 5 16.5 5c1.746 0 3.332.483 4.5 1.253v13C19.832 18.483 18.246 18 16.5 18c-1.746 0-3.332.483-4.5 1.253"/>

                </svg>

            </div>

        </div>

    </a>
</div>

{{-- CHARTS --}}
<div class="grid grid-cols-1 xl:grid-cols-2
            gap-6 mt-8 mb-6"> 

            <div class="bg-white dark:bg-gray-800 p-6 dark:text-white rounded-2xl shadow-sm border dark:border-gray-700 transition">
        <h2 class="mb-4 font-bold ">Revenue Overview</h2>
        <canvas id="lineChart"></canvas>
    </div>

    <div class="bg-white dark:bg-gray-800 dark:text-white p-6 rounded-2xl shadow-sm border dark:border-gray-700 transition">
        <h2 class="mb-4 font-bold">Enrollments</h2>
        <canvas id="pieChart"></canvas>
    </div>

</div>

@section('scripts')


@endsection


<script>
    new Chart(document.getElementById('lineChart'), {
        type: 'line',
        data: {
            labels: ['Jan','Feb','Mar','Apr','May','Jun'],
            datasets: [{
                label: 'Revenue',
                data: [1000,2000,1500,3000,2500,4000],
                borderColor: 'blue'
            }]
        }
    });
    
    new Chart(document.getElementById('pieChart'), {
        type: 'doughnut',
        data: {
            labels: ['Programming','Design','Business'],
            datasets: [{
                data: [40,30,30],
                backgroundColor: ['blue','green','orange']
            }]
        }
    });
    </script>
@endsection