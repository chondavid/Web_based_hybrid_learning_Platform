<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;

use Laravel\Socialite\Facades\Socialite;

use App\Models\User;

use Illuminate\Support\Str;

class GoogleController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')

            ->stateless()

            ->redirect();
    }

    public function callback()
    {
        $googleUser = Socialite::driver('google')

            ->stateless()

            ->user();

        $user = User::where(

            'email',

            $googleUser->email

        )->first();

        if (!$user) {

            $user = User::create([

                'name' => $googleUser->name,

                'email' => $googleUser->email,

                'password' => bcrypt(
                    Str::random(16)
                ),

                'role' => 'student'
            ]);
        }

        $token = $user

            ->createToken('auth_token')

            ->plainTextToken;

            return redirect(

                "http://localhost:5173/google-success?" .
            
                http_build_query([
            
                    'token' => $token,
            
                    'name' => $user->name,
            
                    'email' => $user->email,
                ])
            );
    }
}