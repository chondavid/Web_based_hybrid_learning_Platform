<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | GET PROFILE
    |--------------------------------------------------------------------------
    */

    public function me(Request $request)
    {
        return response()->json(
            $request->user()
        );
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE PROFILE
    |--------------------------------------------------------------------------
    */

    public function update(Request $request)
    {
        $request->validate([

            'name' =>
                'required|string|max:255',

        ]);

        $user = $request->user();

        $user->update([

            'name' =>
                $request->name,
        ]);

        return response()->json([

            'message' =>
                'Profile updated successfully',

            'user' =>
                $user
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | UPLOAD AVATAR
    |--------------------------------------------------------------------------
    */

    public function uploadAvatar(Request $request)
    {
        $request->validate([

            'avatar' =>
                'required|image|max:2048'
        ]);

        $path = $request
            ->file('avatar')
            ->store(
                'avatars',
                'public'
            );

        $user = $request->user();

        $user->avatar = $path;

        $user->save();

        return response()->json([

            'message' =>
                'Avatar updated successfully',

            'avatar' =>
                $path
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | CHANGE PASSWORD
    |--------------------------------------------------------------------------
    */

    public function changePassword(Request $request)
    {
        $request->validate([

            'current_password' =>
                'required',

            'new_password' =>
                'required|min:8'
        ]);

        $user = $request->user();

        if (
            !Hash::check(

                $request->current_password,

                $user->password
            )
        ) {

            return response()->json([

                'message' =>
                    'Current password is incorrect'

            ], 400);
        }

        $user->password =
            bcrypt(
                $request->new_password
            );

        $user->save();

        return response()->json([

            'message' =>
                'Password changed successfully'
        ]);
    }
}