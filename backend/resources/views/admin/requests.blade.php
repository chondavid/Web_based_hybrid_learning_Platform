<!DOCTYPE html>
<html>
<head>
    <title>Instructor Requests</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="p-6">

<h1 class="text-2xl font-bold mb-4">Instructor Requests</h1>

@foreach($users as $user)
<div class="bg-white p-4 mb-3 shadow rounded">
    <h3>{{ $user->name }}</h3>
    <p>{{ $user->email }}</p>

    <form method="POST" action="/admin/approve/{{ $user->id }}">
        @csrf
        <button class="bg-green-500 text-white px-3 py-1 rounded">
            Approve
        </button>
    </form>

    <form method="POST" action="/admin/reject/{{ $user->id }}">
        @csrf
        <button class="bg-red-500 text-white px-3 py-1 rounded mt-2">
            Reject
        </button>
    </form>
</div>
@endforeach

</body>
</html>