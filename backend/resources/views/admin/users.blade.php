@extends('layouts.admin')

@section('content')

{{-- Alerts --}}
@if(session('success'))
    <div class="bg-green-100 text-green-600 p-2 mb-3 rounded">
        {{ session('success') }}
    </div>
@endif

@if(session('error'))
    <div class="bg-red-100 text-red-600 p-2 mb-3 rounded">
        {{ session('error') }}
    </div>
@endif

<div class="bg-white p-6 rounded-xl shadow dark:bg-gray-800 p-6 rounded-2xl shadow-sm border dark:border-gray-700 transition">

    <div class="flex justify-between items-center mb-6">

        <div>

            <h2
                class="
                    text-2xl
                    font-bold
                    text-gray-800
                    dark:text-white
                "
            >
                Users Management
            </h2>

            <p
                class="
                    text-gray-500
                    mt-1
                "
            >
                Manage all users in the system
            </p>

        </div>

    </div>

    <!-- 🔍 Search + Filter -->
    <form method="GET" id="filterForm" class="flex gap-4 mb-4">

        <input type="text" name="search"
               value="{{ request('search') }}"
               placeholder="Search name or email..."
               class="border px-3 py-2 rounded w-64"
               oninput="submitForm()">

        <select name="role" onchange="submitForm()"
                class="border px-3 py-2 rounded">
            <option value="">All Roles</option>
            <option value="admin" {{ request('role')=='admin'?'selected':'' }}>Admin</option>
            <option value="instructor" {{ request('role')=='instructor'?'selected':'' }}>Instructor</option>
            <option value="student" {{ request('role')=='student'?'selected':'' }}>Student</option>
        </select>

        <select name="status" onchange="submitForm()"
                class="border px-3 py-2 rounded">
            <option value="">All Status</option>
            <option value="active" {{ request('status')=='active'?'selected':'' }}>Active</option>
            <option value="blocked" {{ request('status')=='blocked'?'selected':'' }}>Blocked</option>
        </select>

    </form>

    <table class="w-full text-left">

        <thead>
            <tr class="border-b hover:black">
                <th class="p-3 dark:text-white font-medium">Name</th>
                <th class="p-3 dark:text-white font-medium">Email</th>
                <th class="p-3 dark:text-white font-medium">Role</th>
                <th class="p-3 dark:text-white font-medium">Status</th>
                <th class="p-3 dark:text-white font-medium">Action</th>
            </tr>
        </thead>

        <tbody>
            @foreach($users as $user)
            <tr class="border-b hover:bg-gray-50">
                </td>
                <td class="p-3 dark:text-white font-medium">{{ $user->name }}</td>
                <td class="p-3 dark:text-white font-medium">{{ $user->email }}</td>

                <td>

                    @if($user->role == 'admin')
                
                        <span class="px-3 py-1 rounded-full text-sm font-medium
                                     bg-red-100 text-red-600
                                     dark:bg-red-900 dark:text-red-300">
                
                            Admin
                        </span>
                
                    @elseif($user->role == 'instructor')
                
                        <span class="px-3 py-1 rounded-full text-sm font-medium
                                     bg-purple-100 text-purple-600
                                     dark:bg-purple-900 dark:text-purple-300">
                
                            Instructor
                
                        </span>
                
                    @else
                
                        <span class="px-3 py-1 rounded-full text-sm font-medium
                                     bg-blue-100 text-blue-600
                                     dark:bg-blue-900 dark:text-blue-300">
                
                            Student
                
                        </span>
                
                    @endif
                
                </td>
<td>

    @if($user->status == 'active')

        <span class="px-3 py-1 rounded-full text-sm font-medium
                     bg-green-100 text-green-600
                     dark:bg-green-900 dark:text-green-300">

            Active

        </span>

    @else

        <span class="px-3 py-1 rounded-full text-sm font-medium
                     bg-red-100 text-red-600
                     dark:bg-red-900 dark:text-red-300">

            Blocked

        </span>

    @endif

</td>

                <td class="flex gap-2">

                    {{-- 🔥 DELETE BUTTON (MODAL) --}}
                    @if($user->id !== auth()->id())
                        <button onclick="openModal({{ $user->id }})"
                                class="bg-red-600 dark:text-white text-white px-3 py-1 rounded">
                            Delete
                        </button>
                    @endif

                    {{-- 🔄 BLOCK / UNBLOCK --}}
                    <form method="POST" action="{{ route('admin.users.toggle', $user->id) }}">
                        @csrf
                        @method('PATCH')

                        @if($user->status == 'active')
                            <button class="bg-red-600 dark:text-white text-white px-3 py-1 rounded">
                                Block
                            </button>
                        @else
                            <button class="bg-green-500 dark:text-white text-white px-3 py-1 rounded">
                                Unblock
                            </button>
                        @endif
                    </form>

                </td>
            </tr>
            @endforeach
        </tbody>

    </table>

</div>

<!-- 🔥 DELETE MODAL -->
<div id="deleteModal"
     class="fixed inset-0 bg-black/70 hidden items-center justify-center z-50"
     onclick="closeModal()">

    <div onclick="event.stopPropagation()"
         class="bg-white rounded-xl p-6 w-96 shadow-lg text-center">

        <h2 class="text-lg font-bold mb-3">Are you sure?</h2>
        <p class="text-gray-600 mb-4">This action cannot be undone.</p>

        <form id="deleteForm" method="POST">
            @csrf
            @method('DELETE')

            <div class="flex justify-center gap-3">
                <button type="button" onclick="closeModal()"
                        class="px-4 py-2 bg-gray-300 rounded">
                    Cancel
                </button>

                <button type="submit"
                        class="px-4 py-2 bg-red-600 text-white rounded">
                    Delete
                </button>
            </div>
        </form>

    </div>

</div>

<script>
function openModal(userId) {
    const modal = document.getElementById('deleteModal');
    const form = document.getElementById('deleteForm');

    form.action = `/admin/users/${userId}`;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('deleteModal');

    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function submitForm() {
    document.getElementById('filterForm').submit();
}
</script>

@endsection