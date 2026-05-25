import { useState } from "react";

import axios from "axios";

import { useParams, useNavigate } from "react-router-dom";

export default function ResetPassword() {

    /*
    |--------------------------------------------------------------------------
    | TOKEN
    |--------------------------------------------------------------------------
    */

    const { token } = useParams();

    const navigate = useNavigate();

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    const [password, setPassword] = useState("");

    const [passwordConfirmation, setPasswordConfirmation]
        = useState("");

    const [message, setMessage] = useState("");

    /*
    |--------------------------------------------------------------------------
    | HANDLE RESET
    |--------------------------------------------------------------------------
    */

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(

                "http://127.0.0.1:8000/api/reset-password",

                {
                    token,

                    password,

                    password_confirmation:
                        passwordConfirmation
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {

                navigate("/login");

            }, 2000);

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Reset failed"
            );
        }
    };

    return (

        <div
            className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-[#F8FAFC]
                px-6
            "
        >

            <div
                className="
                    w-full
                    max-w-md
                    bg-white
                    p-8
                    rounded-3xl
                    shadow-xl
                "
            >

                <h1
                    className="
                        text-4xl
                        font-black
                        mb-6
                    "
                >

                    Reset Password

                </h1>

                <form
                    onSubmit={handleSubmit}
                >

                    {/* PASSWORD */}
                    <input
                        type="password"

                        placeholder="New Password"

                        value={password}

                        onChange={(e) =>
                            setPassword(e.target.value)
                        }

                        className="
                            w-full
                            h-14
                            px-5
                            rounded-2xl
                            border
                            border-gray-200
                            outline-none
                            mb-4
                        "
                    />

                    {/* CONFIRM PASSWORD */}
                    <input
                        type="password"

                        placeholder="Confirm Password"

                        value={passwordConfirmation}

                        onChange={(e) =>
                            setPasswordConfirmation(
                                e.target.value
                            )
                        }

                        className="
                            w-full
                            h-14
                            px-5
                            rounded-2xl
                            border
                            border-gray-200
                            outline-none
                            mb-5
                        "
                    />

                    {/* BUTTON */}
                    <button
                        className="
                            w-full
                            h-14
                            rounded-2xl
                            bg-blue-600
                            text-white
                            font-bold
                        "
                    >

                        Reset Password

                    </button>

                </form>

                {/* MESSAGE */}
                {
                    message && (

                        <p
                            className="
                                mt-5
                                text-center
                                text-green-600
                            "
                        >

                            {message}

                        </p>
                    )
                }

            </div>

        </div>
    );
}