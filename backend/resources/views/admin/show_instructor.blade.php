@extends('layouts.admin')

@section('content')

<div class="bg-white p-6 rounded-xl shadow dark:border-gray-700 dark:bg-gray-800">

    <div class="flex items-center gap-4 mb-6">

        {{-- PROFILE IMAGE --}}
        <img
        src="{{ asset('storage/' . $profile->profile_image) }}"
        onclick="openProfileModal(this.src)"
        class="w-32 h-32 rounded-full object-cover
            border-4 border-white shadow-lg
            cursor-pointer hover:scale-105
            transition duration-300"
        >

        {{-- PROFILE MODAL --}}
        <div id="profileModal"
        class="fixed inset-0 bg-black/80 hidden
                items-center justify-center z-50">

        <div class="relative">

            {{-- CLOSE --}}
            <button
                onclick="closeProfileModal()"
                class="absolute -top-12 right-0
                    bg-red-500 hover:bg-red-600
                    text-white px-4 py-2 rounded-lg">

                X

            </button>

            {{-- IMAGE --}}
            <img
                id="profilePreview"
                class="max-w-[90vw] max-h-[85vh]
                    rounded-2xl shadow-2xl
                    border-4 border-white"
            >

        </div>

        </div>

        <div>
            <h2 class="text-2xl font-bold dark:text-white">
                {{ $profile->user->name }}
            </h2>

            <p class="text-gray-500 dark:text-white">
                {{ $profile->user->email }}
            </p>
        </div>

    </div>

    <div class="space-y-4 ">

        <div>
            <h3 class="font-bold dark:text-white">Bio</h3>
            <p class="dark:text-white">{{ $profile->bio }}</p>
        </div>

        <div>
            <h3 class="font-bold dark:text-white">Experience</h3>
            <p class="dark:text-white">{{ $profile->experience }}</p>
        </div>

        <div>
            <h3 class="font-bold dark:text-white">Skills</h3>
            <p class="dark:text-white">{{ $profile->skills }}</p>
        </div>

        <div>
            <h3 class="font-bold dark:text-white">Education</h3>
            <p class="dark:text-white">{{ $profile->education }}</p>
        </div>

        <div>
            <h3 class="font-bold dark:text-white">Occupation</h3>
            <p class="dark:text-white">{{ $profile->occupation }}</p>
        </div>
        <div>
            <h3 class="font-bold dark:text-white">Github</h3>
            <p class="dark:text-white">{{ $profile->github}}</p>
        </div>
        <div>
            <h3 class="font-bold dark:text-white">Linkin</h3>
            <p class="dark:bg-white-800">
                <p class="dark:text-white">{{ $profile->linkedin}}</p>

            </p>
        </div>
        <div>
            <h3 class="font-bold mb-2 dark:text-white">Certificate</h3>

            {{-- CERTIFICATE IMAGE --}}
        <img
        src="{{ asset('storage/' . $profile->certificate) }}"
        onclick="openCertificateModal(this.src)"
        class="w-64 rounded-lg border cursor-pointer
            hover:scale-105 hover:shadow-xl
            transition duration-300"
        >

{{-- MODAL --}}
        <div id="certificateModal"
        class="fixed inset-0 bg-black/80 hidden
                items-center justify-center z-50">

        {{-- CONTENT --}}
        <div class="relative">

            {{-- CLOSE BUTTON --}}
            <button
                onclick="closeCertificateModal()"
                class="absolute -top-12 right-0
                    bg-red-500 hover:bg-red-600
                    text-white px-4 py-2 rounded-lg">

                X

            </button>

            {{-- IMAGE --}}
            <img
                id="certificatePreview"
                class="max-w-[90vw] max-h-[85vh]
                    rounded-xl shadow-2xl border-4 border-white"
            >

        </div>

        </div>
        </div>

    </div>

</div>
{{-- SCRIPT --}}
<script>

    function openCertificateModal(src) {
    
        const modal = document.getElementById('certificateModal');
    
        const image = document.getElementById('certificatePreview');
    
        image.src = src;
    
        modal.classList.remove('hidden');
    
        modal.classList.add('flex');
    }
    
    function closeCertificateModal() {
    
        const modal = document.getElementById('certificateModal');
    
        modal.classList.add('hidden');
    
        modal.classList.remove('flex');
    }
    
    </script>
    <script>

        function openProfileModal(src) {
        
            const modal = document.getElementById('profileModal');
        
            const image = document.getElementById('profilePreview');
        
            image.src = src;
        
            modal.classList.remove('hidden');
        
            modal.classList.add('flex');
        }
        
        function closeProfileModal() {
        
            const modal = document.getElementById('profileModal');
        
            modal.classList.add('hidden');
        
            modal.classList.remove('flex');
        }
        
        </script>
@endsection