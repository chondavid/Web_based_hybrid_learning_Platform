import { useState } from "react";

import axios from "axios";
import Lottie from "lottie-react";

import learningAnimation
from "../../assets/student.json";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaArrowRight
} from "react-icons/fa";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

export default function Register() {

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [
        passwordConfirmation,
        setPasswordConfirmation
    ] = useState("");

    const [loading, setLoading]
        = useState(false);

    const [message, setMessage]
        = useState("");

    /*
    |--------------------------------------------------------------------------
    | HANDLE REGISTER
    |--------------------------------------------------------------------------
    */

    const handleRegister = async (e) => {

        e.preventDefault();

        setLoading(true);

        setMessage("");

        try {

            const response =
                await axios.post(

                    "http://127.0.0.1:8000/api/auth/register",

                    {
                        name,
                        email,
                        password,

                        password_confirmation:
                            passwordConfirmation
                    }
                );

            localStorage.setItem(

                "token",

                response.data.token
            );

            localStorage.setItem(

                "user",

                JSON.stringify(
                    response.data.user
                )
            );

            window.location.href = "/";

        } catch (error) {

            setMessage(

                error.response?.data?.message ||

                "Registration failed"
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
                overflow-hidden
                bg-gradient-to-br
                from-[#EFF6FF]
                via-white
                to-[#DBEAFE]
                flex
                items-center
                justify-center
                px-4
                py-10
            "
        >

            {/* BACKGROUND */}
            <div
                className="
                    absolute
                    top-[-120px]
                    left-[-120px]
                    w-[300px]
                    h-[300px]
                    rounded-full
                    bg-blue-200/40
                    blur-3xl
                "
            />

            <div
                className="
                    absolute
                    bottom-[-120px]
                    right-[-120px]
                    w-[300px]
                    h-[300px]
                    rounded-full
                    bg-indigo-200/40
                    blur-3xl
                "
            />

            {/* CARD */}
            <motion.div

                initial={{
                    opacity: 0,
                    y: 30
                }}

                animate={{
                    opacity: 1,
                    y: 0
                }}

                transition={{
                    duration: 0.7
                }}

                className="
                    relative
                    z-10
                    w-full
                    max-w-[1050px]
                    bg-white/90
                    backdrop-blur-xl
                    rounded-[32px]
                    overflow-hidden
                    shadow-[0_20px_70px_rgba(37,99,235,0.12)]
                    grid
                    grid-cols-1
                    lg:grid-cols-2
                "
            >

                {/* LEFT SIDE */}
{/* LEFT SIDE */}
<div
    className="
        hidden
        lg:flex
        relative
        overflow-hidden
        bg-gradient-to-br
        from-blue-600
        via-blue-700
        to-indigo-800
        items-center
        justify-center
        p-10
    "
>

    {/* BLUR */}
    <div
        className="
            absolute
            top-[-80px]
            left-[-80px]
            w-[220px]
            h-[220px]
            rounded-full
            bg-white/10
            blur-3xl
        "
    />

    <div
        className="
            absolute
            bottom-[-80px]
            right-[-80px]
            w-[220px]
            h-[220px]
            rounded-full
            bg-blue-300/10
            blur-3xl
        "
    />

    {/* CONTENT */}
    <div
        className="
            relative
            z-10
            text-center
            max-w-[500px]
        "
    >

        {/* BADGE */}
        <div
            className="
                inline-flex
                items-center
                px-4
                py-2
                rounded-full
                bg-white/20
                backdrop-blur-md
                text-white
                text-sm
                font-semibold
                mb-6
            "
        >

            Modern Learning Platform

        </div>

        {/* ANIMATION */}
        <motion.div

            animate={{
                y: [0, -10, 0]
            }}

            transition={{
                duration: 4,
                repeat: Infinity
            }}
        >

            <Lottie

                animationData={
                    learningAnimation
                }

                loop={true}

                className="
                    w-[340px]
                    h-[340px]
                    mx-auto
                "
            />

        </motion.div>

        {/* TITLE */}
        <h1
            className="
                text-white
                text-[42px]
                leading-[52px]
                font-black
                tracking-[-1px]
                mt-2
            "
        >

            Start Your
            Learning Journey
            Today

        </h1>

        {/* DESCRIPTION */}
        <p
            className="
                text-blue-100
                mt-5
                leading-8
                text-[16px]
                max-w-[460px]
                mx-auto
            "
        >

            Join thousands of students
            learning modern technology,
            programming, design, and
            digital skills from expert
            instructors.

        </p>

    </div>

</div>

                {/* RIGHT SIDE */}
                <div
                    className="
                        flex
                        items-center
                        justify-center
                        px-6
                        md:px-10
                        lg:px-12
                        py-10
                    "
                >

                    <div className="w-full max-w-[430px]">

                        {/* LOGO */}
                        <div className="mb-8">

                            <div
                                className="
                                    w-16
                                    h-16
                                    rounded-[22px]
                                    bg-gradient-to-br
                                    from-blue-500
                                    to-blue-700
                                    flex
                                    items-center
                                    justify-center
                                    shadow-[0_15px_40px_rgba(37,99,235,0.25)]
                                "
                            >

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="
                                        w-8
                                        h-8
                                        text-white
                                    "
                                >

                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="
                                            M12 14L21 9L12 4L3 9L12 14ZM12 14
                                            L18 11V17L12 20L6 17V11L12 14Z
                                        "
                                    />

                                </svg>

                            </div>

                        </div>

                        {/* HEADER */}
                        <div className="mb-8">

                            <h1
                                className="
                                    text-[36px]
                                    leading-[42px]
                                    font-black
                                    tracking-[-1px]
                                    text-gray-900
                                "
                            >

                                Create Account

                            </h1>

                            <p
                                className="
                                    mt-3
                                    text-gray-500
                                    leading-7
                                "
                            >

                                Create your account and
                                start learning from
                                world-class instructors.

                            </p>

                        </div>

                        {/* FORM */}
                        <form
                            onSubmit={handleRegister}
                        >

                            {/* NAME */}
                            <div className="mb-5">

                                <label
                                    className="
                                        block
                                        mb-2
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                    "
                                >

                                    Full Name

                                </label>

                                <div
                                    className="
                                        flex
                                        items-center
                                        h-14
                                        px-5
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        focus-within:border-blue-500
                                        focus-within:ring-4
                                        focus-within:ring-blue-100
                                        transition
                                    "
                                >

                                    <FaUser
                                        className="
                                            text-gray-400
                                            mr-3
                                        "
                                    />

                                    <input
                                        type="text"

                                        placeholder="Enter your full name"

                                        value={name}

                                        onChange={(e) =>
                                            setName(
                                                e.target.value
                                            )
                                        }

                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                        "
                                    />

                                </div>

                            </div>

                            {/* EMAIL */}
                            <div className="mb-5">

                                <label
                                    className="
                                        block
                                        mb-2
                                        text-sm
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
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        focus-within:border-blue-500
                                        focus-within:ring-4
                                        focus-within:ring-blue-100
                                        transition
                                    "
                                >

                                    <FaEnvelope
                                        className="
                                            text-gray-400
                                            mr-3
                                        "
                                    />

                                    <input
                                        type="email"

                                        placeholder="Enter your email"

                                        value={email}

                                        onChange={(e) =>
                                            setEmail(
                                                e.target.value
                                            )
                                        }

                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                        "
                                    />

                                </div>

                            </div>

                            {/* PASSWORD */}
                            <div className="mb-5">

                                <label
                                    className="
                                        block
                                        mb-2
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                    "
                                >

                                    Password

                                </label>

                                <div
                                    className="
                                        flex
                                        items-center
                                        h-14
                                        px-5
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        focus-within:border-blue-500
                                        focus-within:ring-4
                                        focus-within:ring-blue-100
                                        transition
                                    "
                                >

                                    <FaLock
                                        className="
                                            text-gray-400
                                            mr-3
                                        "
                                    />

                                    <input
                                        type="password"

                                        placeholder="Enter password"

                                        value={password}

                                        onChange={(e) =>
                                            setPassword(
                                                e.target.value
                                            )
                                        }

                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                        "
                                    />

                                </div>

                            </div>

                            {/* CONFIRM PASSWORD */}
                            <div className="mb-6">

                                <label
                                    className="
                                        block
                                        mb-2
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                    "
                                >

                                    Confirm Password

                                </label>

                                <div
                                    className="
                                        flex
                                        items-center
                                        h-14
                                        px-5
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        focus-within:border-blue-500
                                        focus-within:ring-4
                                        focus-within:ring-blue-100
                                        transition
                                    "
                                >

                                    <FaLock
                                        className="
                                            text-gray-400
                                            mr-3
                                        "
                                    />

                                    <input
                                        type="password"

                                        placeholder="Confirm password"

                                        value={
                                            passwordConfirmation
                                        }

                                        onChange={(e) =>
                                            setPasswordConfirmation(
                                                e.target.value
                                            )
                                        }

                                        className="
                                            w-full
                                            bg-transparent
                                            outline-none
                                        "
                                    />

                                </div>

                            </div>

                            {/* BUTTON */}
                            <motion.button

                                whileHover={{
                                    scale: 1.01
                                }}

                                whileTap={{
                                    scale: 0.98
                                }}

                                disabled={loading}

                                className="
                                    w-full
                                    h-14
                                    rounded-2xl
                                    bg-gradient-to-r
                                    from-blue-600
                                    to-blue-700
                                    text-white
                                    font-bold
                                    flex
                                    items-center
                                    justify-center
                                    gap-2
                                    shadow-[0_15px_40px_rgba(37,99,235,0.25)]
                                    hover:shadow-[0_20px_50px_rgba(37,99,235,0.35)]
                                    transition-all
                                "
                            >

                                {
                                    loading
                                        ? "Creating..."
                                        : "Create Account"
                                }

                                <FaArrowRight />

                            </motion.button>

                        </form>

                        {/* ERROR */}
                        {
                            message && (

                                <div
                                    className="
                                        mt-5
                                        py-4
                                        rounded-2xl
                                        bg-red-50
                                        border
                                        border-red-100
                                        text-red-500
                                        text-center
                                        text-sm
                                        font-medium
                                    "
                                >

                                    {message}

                                </div>
                            )
                        }

                        {/* FOOTER */}
                        <div
                            className="
                                mt-8
                                text-center
                            "
                        >

                            <p
                                className="
                                    text-gray-500
                                "
                            >

                                Already have an account?

                                <Link
                                    to="/login"

                                    className="
                                        ml-2
                                        text-blue-600
                                        font-bold
                                        hover:underline
                                    "
                                >

                                    Login

                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </motion.div>

        </section>
    );
}