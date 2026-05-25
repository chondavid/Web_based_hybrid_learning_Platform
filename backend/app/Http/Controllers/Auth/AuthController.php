<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;

class AuthController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | REGISTER
    |--------------------------------------------------------------------------
    */

    public function register(Request $request)
    {
        $request->validate([ 
         'name' => 'required',
         'email' => 'required|email|unique:users',
         'password' => 'required|min:6|confirmed' ]);
    
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => bcrypt($request->password),
            'role'     => 'student'
        ]);
    
        $user->sendEmailVerificationNotification();
    
        $token = $user->createToken('auth_token')->plainTextToken;
    
        return response()->json([
            'message' => 'Registered successfully. Please verify your email.',
            'token'   => $token,
            'user'    => $user
        ], 201);
    }

    /*
    |--------------------------------------------------------------------------
    | LOGIN
    |--------------------------------------------------------------------------
    */
 
        public function login(Request $request)
        {
            if (!Auth::attempt(
                $request->only('email', 'password')
            )) {

                return response()->json([
                    'message' => 'Invalid credentials'
                ], 401);
            }

            $user = Auth::user();

            // CHECK EMAIL VERIFIED
            if (!$user->hasVerifiedEmail()) {

                return response()->json([
                    'message' => 'Please verify your email first'
                ], 403);
            }

            // CREATE TOKEN
            $token = $user
                ->createToken('auth_token')
                ->plainTextToken;

            return response()->json([
                'token' => $token,
                'user' => $user
            ]);
        }


}

