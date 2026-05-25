<!DOCTYPE html>
<html class="transition duration-300">

<head>
    <title>Admin</title>

    {{-- Tailwind --}}
    <script src="https://cdn.tailwindcss.com"></script>

    {{-- Chart.js --}}
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

    {{-- DARK MODE CONFIG --}}
    <script>

        tailwind.config = {
            darkMode: 'class'
        }

        // load saved theme
        if (
            localStorage.theme === 'dark' ||
            (
                !('theme' in localStorage) &&
                window.matchMedia('(prefers-color-scheme: dark)').matches
            )
        ) {
            document.documentElement.classList.add('dark');
        }

    </script>

</head>

<body class="bg-gray-100 dark:bg-gray-900 dark:text-black
             font-sans transition duration-300">

<div class="flex h-screen">

    {{-- SIDEBAR --}}
    <aside class="w-64 bg-gradient-to-b from-blue-900 to-blue-700
              dark:from-gray-950 dark:to-gray-900
              text-white flex flex-col transition duration-300">

    <div class="p-6 text-lg ce font-bold flex items-center gap-2">
    
        <!-- Crown Icon -->
        <svg class="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" stroke-width="2"
            viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round"
                d="M3 7l4 4 5-7 5 7 4-4v10H3V7z" />
        </svg>
    
        <h1>Admin</h1>
    </div>

    <nav class="flex-1 px-4 space-y-2">

        <!-- Dashboard -->
        <a href="{{ route('admin.dashboard') }}"
            class="flex  items-center gap-3 p-3 rounded-lg dark:text-white hover:bg-white/20 transition">
            <svg class="w-5 h-5 " fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M3 12l2-2 4 4 8-8 4 4" />
            </svg>
            Dashboard
        </a>
    
        <!-- Users -->
        <a href="{{ route('admin.users') }}"
            class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M5.121 17.804A10.97 10.97 0 0112 15c2.485 0 4.779.805 6.879 2.164M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Users
        </a>
    
        <!-- Instructor -->
        <a href="{{ route('admin.instructor.requests') }}"
            class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M12 14l9-5-9-5-9 5 9 5z" />
            </svg>
            Instructor
        </a>
    
        <!-- Courses -->
        <a class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M12 6v6l4 2" />
            </svg>
            Courses
        </a>
    
        <!-- Categories -->
        <a class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Categories
        </a>
    
        <!-- Enrollments -->
        <a class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M9 17v-2a4 4 0 018 0v2" />
            </svg>
            Enrollments
        </a>
    
        <!-- Payments -->
        <a class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
                    d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3 1.343 3 3-1.343 3-3 3m0-12V4m0 16v-2" />
            </svg>
            Payments
        </a>
    
        <!-- Settings -->
        <a class="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20 transition">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round"
          d="M10.325 4.317a1 1 0 011.35-.936l1.725.863a1 1 0 00.95 0l1.725-.863a1 1 0 011.35.936l.287 1.98a1 1 0 00.547.736l1.787.893a1 1 0 010 1.788l-1.787.893a1 1 0 00-.547.736l-.287 1.98a1 1 0 01-1.35.936l-1.725-.863a1 1 0 00-.95 0l-1.725.863a1 1 0 01-1.35-.936l-.287-1.98a1 1 0 00-.547-.736l-1.787-.893a1 1 0 010-1.788l1.787-.893a1 1 0 00.547-.736l.287-1.98z" />
            </svg>
            Settings
        </a>
        <a href="">
            <form method="POST" action="{{ route('logout') }}">
                @csrf
                <button type="submit" class="flex items-center gap-3 p-3 rounded-lg hover:bg-red-500  transition w-full text-left ">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
                        viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                </button>
            </form>  
        </a>
    </nav>

</aside>

    {{-- MAIN --}}
    <div class="flex-1 flex flex-col">

        {{-- TOPBAR --}}
        <div class="bg-white dark:bg-gray-800
                    p-4 flex justify-between items-center
                    shadow transition duration-300 dark:text-white">

            {{-- TITLE --}}
            <h1 class="text-xl font-bold dark:text-white">
                Dashboard
            </h1>

            {{-- RIGHT --}}
            <div class="flex items-center gap-4">

                {{-- SEARCH --}}
                <input
                    class="bg-gray-100 dark:bg-gray-700
                           dark:text-white
                           px-3 py-2 rounded-lg outline-none"
                    placeholder="Search anything..."
                >

                {{-- THEME BUTTON --}}
                <button id="theme-toggle"
                        class="w-10 h-10 rounded-lg
                               bg-gray-100 dark:bg-gray-700
                               flex items-center justify-center
                               transition">

                    🌙

                </button>

                {{-- PROFILE --}}
                <div class="flex items-center gap-2">

                    <div class="w-9 h-9 bg-blue-500 rounded-full
                                text-white flex items-center justify-center">

                        {{ strtoupper(substr(auth()->user()->name, 0, 1)) }}

                    </div>

                    <div>

                        <p class="text-sm font-bold">
                            {{ auth()->user()->name }}
                        </p>

                        <p class="text-xs text-gray-500 dark:text-gray-300">
                            {{ ucfirst(auth()->user()->role) }}
                        </p>

                    </div>

                </div>

            </div>

        </div>

        {{-- CONTENT --}}
        <main class="p-6 overflow-y-auto flex-1">

            @yield('content')

        </main>

    </div>

</div>

{{-- DARK MODE SCRIPT --}}
<script>

    const themeToggle = document.getElementById('theme-toggle');

    // set icon on load
    if (document.documentElement.classList.contains('dark')) {

        themeToggle.innerHTML = '☀️';

    }

    themeToggle.addEventListener('click', () => {

        document.documentElement.classList.toggle('dark');

        if (document.documentElement.classList.contains('dark')) {

            localStorage.theme = 'dark';

            themeToggle.innerHTML = '☀️';

        } else {

            localStorage.theme = 'light';

            themeToggle.innerHTML = '🌙';

        }

    });

</script>

@yield('scripts')

</body>
</html>