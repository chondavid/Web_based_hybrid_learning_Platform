<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class WebAuthController extends Controller
{
    public function showLogin()
    {
        return view('auth.login');
    }

    public function login(Request $request)
    {
        $credentials = $request->only('email', 'password');

        if (Auth::attempt($credentials)) {

            // ❗ check admin only
            if (auth()->user()->role !== 'admin') {
                Auth::logout();
                return back()->with('error', 'Access denied (Admin only)');
            }

            return redirect('/admin/dashboard');
        }

        return back()->with('error', 'Invalid credentials');
    }

    public function logout(Request $request)
    {
        Auth::logout(); // 🔥 logout user

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}