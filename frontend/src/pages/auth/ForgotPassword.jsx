import { useState } from "react";

import axios from "axios";

import {
    FaEnvelope,
    FaArrowRight
} from "react-icons/fa";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

export default function ForgotPassword() {

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    const [email, setEmail] = useState("");

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | HANDLE SUBMIT
    |--------------------------------------------------------------------------
    */

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setMessage("");

        try {

            const response = await axios.post(

                "http://127.0.0.1:8000/api/forgot-password",

                {
                    email
                }
            );

            setSuccess(true);

            setMessage(response.data.message);

        } catch (error) {

            setSuccess(false);

            setMessage(
                error.response?.data?.message ||
                "Failed to send reset link"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <section
            className="
                relative
                min-h-screen
                flex
                items-center
                justify-center
                overflow-hidden
                bg-gradient-to-br
                from-[#EFF6FF]
                via-white
                to-[#DBEAFE]
                px-6
            "
        >

            {/* BACKGROUND BLUR */}
            <div
                className="
                    absolute
                    top-[-120px]
                    left-[-120px]
                    w-[280px]
                    h-[280px]
                    rounded-full
                    bg-blue-200/50
                    blur-3xl
                "
            />

            <div
                className="
                    absolute
                    bottom-[-120px]
                    right-[-120px]
                    w-[280px]
                    h-[280px]
                    rounded-full
                    bg-indigo-200/50
                    blur-3xl
                "
            />

            {/* CARD */}
            <motion.div

                initial={{
                    opacity: 0,
                    y: 40
                }}

                animate={{
                    opacity: 1,
                    y: 0
                }}

                transition={{
                    duration: 0.6
                }}

                className="
                    relative
                    w-full
                    max-w-[460px]
                    bg-white/90
                    backdrop-blur-2xl
                    rounded-[30px]
                    border
                    border-white
                    shadow-[0_20px_60px_rgba(37,99,235,0.12)]
                    overflow-hidden
                "
            >

                {/* TOP LINE */}
                <div
                    className="
                        h-1.5
                        bg-gradient-to-r
                        from-blue-500
                        to-indigo-500
                    "
                />

                <div className="p-8">

                    {/* ICON */}
                    <motion.div

                        initial={{
                            scale: 0.8,
                            opacity: 0
                        }}

                        animate={{
                            scale: 1,
                            opacity: 1
                        }}

                        transition={{
                            delay: 0.2
                        }}

                        className="
                            flex
                            justify-center
                            mb-7
                        "
                    >

                        <div
                            className="
                                w-20
                                h-20
                                rounded-[24px]
                                bg-gradient-to-br
                                from-blue-500
                                to-indigo-600
                                flex
                                items-center
                                justify-center
                                text-white
                                text-3xl
                                shadow-lg
                                shadow-blue-100
                            "
                        >

                            <FaEnvelope />

                        </div>

                    </motion.div>

                    {/* TITLE */}
                    <div className="text-center">

                        <h1
                            className="
                                text-[34px]
                                leading-[42px]
                                font-black
                                tracking-[-1px]
                                text-gray-900
                            "
                        >

                            Forgot Password

                        </h1>

                        <p
                            className="
                                mt-4
                                text-gray-500
                                leading-7
                                text-[15px]
                            "
                        >

                            Enter your email address and we’ll send
                            you a password reset link.

                        </p>

                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={handleSubmit}
                        className="mt-9"
                    >

                        {/* EMAIL */}
                        <div className="mb-6">

                            <label
                                className="
                                    block
                                    mb-3
                                    font-semibold
                                    text-gray-700
                                "
                            >

                                Email Address

                            </label>

                            <div
                                className="
                                    flex
                                    items-center
                                    h-14
                                    px-5
                                    rounded-2xl
                                    bg-[#F8FAFC]
                                    border
                                    border-gray-200
                                    focus-within:border-blue-500
                                    focus-within:ring-4
                                    focus-within:ring-blue-100
                                    transition
                                "
                            >

                                <FaEnvelope
                                    className="
                                        text-gray-400
                                        mr-4
                                    "
                                />

                                <input
                                    type="email"

                                    placeholder="Enter your email"

                                    value={email}

                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }

                                    className="
                                        w-full
                                        bg-transparent
                                        outline-none
                                        text-gray-700
                                    "
                                />

                            </div>

                        </div>

                        {/* BUTTON */}
                        <motion.button

                            whileHover={{
                                scale: 1.02
                            }}

                            whileTap={{
                                scale: 0.98
                            }}

                            disabled={loading}

                            className="
                                w-full
                                h-14
                                rounded-2xl
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                font-bold
                                text-lg
                                transition
                                shadow-lg
                                shadow-blue-100
                                flex
                                items-center
                                justify-center
                                gap-3
                            "
                        >

                            {
                                loading
                                    ? "Sending..."
                                    : "Send Reset Link"
                            }

                            <FaArrowRight />

                        </motion.button>

                    </form>

                    {/* MESSAGE */}
                    {
                        message && (

                            <motion.div

                                initial={{
                                    opacity: 0,
                                    y: 10
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}

                                className={`

                                    mt-5
                                    py-3
                                    rounded-xl
                                    border
                                    text-center
                                    text-sm
                                    font-medium

                                    ${
                                        success

                                            ? `
                                                bg-green-50
                                                border-green-100
                                                text-green-600
                                            `

                                            : `
                                                bg-red-50
                                                border-red-100
                                                text-red-500
                                            `
                                    }
                                `}
                            >

                                {message}

                            </motion.div>

                        )
                    }

                    {/* FOOTER */}
                    <div
                        className="
                            mt-8
                            text-center
                        "
                    >

                        <p className="text-gray-500">

                            Remember your password?

                            <Link
                                to="/login"

                                className="
                                    ml-2
                                    text-blue-600
                                    font-bold
                                    hover:underline
                                "
                            >

                                Back to Login

                            </Link>

                        </p>

                    </div>

                </div>

            </motion.div>

        </section>
    );
}