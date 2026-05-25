<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class IsAdmin
{
    public function handle(
        Request $request,
        Closure $next
    ) {

        // CHECK LOGIN
        if (!Auth::check()) {

            return redirect('/login');
        }

        // CHECK ADMIN ROLE
        if (Auth::user()->role !== 'admin') {

            abort(403, 'Forbidden - Admin only');
        }

        return $next($request);
    }
}

