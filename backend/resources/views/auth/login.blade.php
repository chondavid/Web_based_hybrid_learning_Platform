<!DOCTYPE html>
<html lang="en">
<head>
    <title>Login</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
    <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'DM Sans', sans-serif; }

        .card {
            background: rgba(255, 255, 255, 0.93);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        }

        .field-input {
            width: 100%;
            background: #F1F5F9;
            border: 1px solid #E2E8F0;
            border-radius: 10px;
            padding: 0 44px 0 16px;
            height: 48px;
            font-size: 14px;
            color: #1E293B;
            outline: none;
            transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
            box-sizing: border-box;
            font-family: 'DM Sans', sans-serif;
        }
        .field-input::placeholder { color: #94A3B8; }
        .field-input:focus {
            background: #fff;
            border-color: #06B6D4;
            box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.15);
        }

        .login-btn {
            width: 100%;
            height: 48px;
            border-radius: 10px;
            border: none;
            background: linear-gradient(135deg, #06B6D4 0%, #6366F1 100%);
            color: #fff;
            font-family: 'DM Sans', sans-serif;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            letter-spacing: 0.02em;
            transition: opacity 0.2s, transform 0.15s;
            position: relative;
            overflow: hidden;
        }
        .login-btn::before {
            content: '';
            position: absolute;
            inset: 0;
            background: rgba(255,255,255,0);
            transition: background 0.2s;
        }
        .login-btn:hover::before { background: rgba(255,255,255,0.1); }
        .login-btn:active { transform: scale(0.98); }

        .label-tag {
            display: block;
            font-size: 11px;
            font-weight: 500;
            letter-spacing: 0.07em;
            text-transform: uppercase;
            color: #64748B;
            margin-bottom: 6px;
        }

        .bg-mesh {
            background-color: #06B6D4;
            background-image:
                radial-gradient(at 20% 30%, #6366F1 0px, transparent 55%),
                radial-gradient(at 80% 10%, #06B6D4 0px, transparent 50%),
                radial-gradient(at 60% 80%, #818CF8 0px, transparent 50%),
                radial-gradient(at 10% 80%, #22D3EE 0px, transparent 45%);
        }

        .badge {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            background: rgba(6,182,212,0.12);
            color: #0891B2;
            font-size: 11px;
            padding: 3px 10px;
            border-radius: 20px;
            font-weight: 500;
        }

        .divider {
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 20px 0;
        }
        .divider-line { flex: 1; height: 1px; background: #E2E8F0; }
        .divider-text { font-size: 11px; color: #94A3B8; }

        .sso-btn {
            width: 100%;
            height: 44px;
            background: transparent;
            border: 1px solid #E2E8F0;
            border-radius: 10px;
            font-family: 'DM Sans', sans-serif;
            font-size: 13px;
            color: #475569;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: background 0.15s, border-color 0.15s;
        }
        .sso-btn:hover { background: #F8FAFC; border-color: #CBD5E1; }
    </style>
</head>

<body class="bg-mesh min-h-screen flex items-center justify-center p-4">

<div class="card w-full max-w-md rounded-2xl shadow-2xl p-10">

    {{-- Brand mark --}}
    <div class="flex items-center gap-3 mb-8">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
             style="background: linear-gradient(135deg, #06B6D4, #6366F1);">
            <i class="ti ti-school text-white text-lg"></i>
        </div>
        <div>
            <p class="text-sm font-medium text-gray-800 leading-none">EduAdmin</p>
            <p class="text-xs text-gray-400 leading-none mt-0.5">Management Portal</p>
        </div>
    </div>

    {{-- Heading --}}
    <h1 style="font-family:'DM Serif Display',serif; font-size:26px; color:#1E293B; margin:0 0 4px; line-height:1.2;">
        Welcome back
    </h1>
    <p class="text-sm text-slate-400 font-light mb-8">Sign in to your admin account to continue</p>

    {{-- Session error --}}
    @if(session('error'))
        <div class="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm mb-6">
            <i class="ti ti-alert-circle text-base flex-shrink-0"></i>
            <span>{{ session('error') }}</span>
        </div>
    @endif

    {{-- Form --}}
    <form method="POST" action="/login" class="space-y-4">
        @csrf

        {{-- Email --}}
        <div>
            <label for="email" class="label-tag">Email address</label>
            <div class="relative">
                <input id="email"
                       type="email"
                       name="email"
                       value="{{ old('email') }}"
                       placeholder="admin@school.edu"
                       class="field-input"
                       required autofocus>
                <i class="ti ti-mail absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none"></i>
            </div>
            @error('email')
                <p class="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <i class="ti ti-circle-x text-xs"></i> {{ $message }}
                </p>
            @enderror
        </div>

        {{-- Password --}}
        <div>
            
            <div class="relative">
                <input id="password"
                       type="password"
                       name="password"
                       placeholder="••••••••"
                       class="field-input"
                       required>
                <i class="ti ti-lock absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none"></i>
            </div>
            @error('password')
                <p class="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <i class="ti ti-circle-x text-xs"></i> {{ $message }}
                </p>
            @enderror
        </div>

        {{-- Remember me --}}
        <div class="flex items-center gap-2 pt-1">
            <input id="remember" type="checkbox" name="remember"
                   class="w-4 h-4 rounded accent-cyan-500 cursor-pointer">
            <label for="remember" class="text-xs text-slate-500 cursor-pointer select-none">
                Keep me signed in
            </label>
        </div>

        {{-- Submit --}}
        <div class="pt-1">
            <button type="submit" class="login-btn">
                <i class="ti ti-login text-base"></i>
                Sign in
            </button>
        </div>

    </form>
</div>

</body>
</html>