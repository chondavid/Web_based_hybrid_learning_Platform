<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;

use Illuminate\Support\Facades\DB;

use Illuminate\Support\Facades\Mail;

use Illuminate\Support\Facades\Hash;

use Illuminate\Support\Str;

use App\Models\User;

class ForgotPasswordController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | SEND RESET LINK
    |--------------------------------------------------------------------------
    */

    public function forgotPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email'
        ]);

        $user = User::where(
            'email',
            $request->email
        )->first();

        if (!$user) {

            return response()->json([
                'message' => 'Email not found'
            ], 404);
        }

        /*
        |--------------------------------------------------------------------------
        | GENERATE TOKEN
        |--------------------------------------------------------------------------
        */

        $token = Str::random(64);

        DB::table('password_reset_tokens')
            ->updateOrInsert(

                ['email' => $request->email],

                [
                    'token' => $token,
                    'created_at' => now()
                ]
            );

        /*
        |--------------------------------------------------------------------------
        | RESET URL
        |--------------------------------------------------------------------------
        */

        $resetUrl =
            "http://localhost:5173/reset-password/$token";

        /*
        |--------------------------------------------------------------------------
        | SEND EMAIL
        |--------------------------------------------------------------------------
        */

        Mail::raw(

            "Click here to reset your password: $resetUrl",

            function ($message) use ($request) {

                $message->to($request->email)

                    ->subject('Reset Password');
            }
        );

        return response()->json([
            'message' => 'Reset link sent to email'
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | RESET PASSWORD
    |--------------------------------------------------------------------------
    */

    public function resetPassword(Request $request)
    {
        $request->validate([

            'token' => 'required',

            'password' => 'required|min:6|confirmed'

        ]);

        $reset = DB::table('password_reset_tokens')

            ->where(
                'token',
                $request->token
            )

            ->first();

        if (!$reset) {

            return response()->json([
                'message' => 'Invalid token'
            ], 400);
        }

        /*
        |--------------------------------------------------------------------------
        | UPDATE PASSWORD
        |--------------------------------------------------------------------------
        */

        User::where(
            'email',
            $reset->email
        )->update([

            'password' => Hash::make(
                $request->password
            )
        ]);

        /*
        |--------------------------------------------------------------------------
        | DELETE TOKEN
        |--------------------------------------------------------------------------
        */

        DB::table('password_reset_tokens')

            ->where(
                'email',
                $reset->email
            )

            ->delete();

        return response()->json([
            'message' => 'Password reset successful'
        ]);
    }
}