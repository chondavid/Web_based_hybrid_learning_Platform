import { useState } from "react";

import {
    FaEnvelope,
    FaLock
} from "react-icons/fa";

import { motion } from "framer-motion";

import axios from "axios";

import { Link, useNavigate } from "react-router-dom";

export default function Login() {

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    /*
    |--------------------------------------------------------------------------
    | LOGIN
    |--------------------------------------------------------------------------
    */

    const handleLogin = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/api/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            window.location.href = "/";

        } catch (error) {

            console.log(error);

            alert("Invalid email or password");

        } finally {

            setLoading(false);

        }
    };

    return (

        <section
            className="
                min-h-screen
                flex
                items-center
                justify-center
                bg-[#F8FAFC]
                px-6
                py-10
            "
        >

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
                    duration: 0.7
                }}

                className="
                    w-full
                    max-w-[1080px]
                    h-auto
                    rounded-[32px]
                    overflow-hidden
                    bg-gradient-to-r
                    from-[#60A5FA]
                    to-[#2563EB]
                    shadow-[0_20px_60px_rgba(37,99,235,0.15)]
                    grid
                    grid-cols-1
                    lg:grid-cols-2
                "
            >

                {/* LEFT SIDE */}
                <div
                    className="
                        relative
                        p-8
                        flex
                        items-center
                        justify-center
                    "
                >

                    {/* IMAGE CARD */}
                    <motion.div

                        whileHover={{
                            scale: 1.02
                        }}

                        className="
                            relative
                            w-full
                            h-full
                            min-h-[650px]
                            rounded-[35px]
                            overflow-hidden
                            shadow-2xl
                        "
                    >

                        <img
                            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop"
                            alt=""

                            className="
                                w-full
                                h-full
                                object-cover
                            "
                        />

                        {/* OVERLAY */}
                        <div
                            className="
                                absolute
                                inset-0
                                bg-gradient-to-t
                                from-black/70
                                via-black/10
                                to-transparent
                            "
                        />

                        {/* TEXT */}
                        <div
                            className="
                                absolute
                                bottom-10
                                left-10
                                right-10
                                text-white
                            "
                        >

                            <h1
                                className="
                                    text-[55px]
                                    leading-[60px]
                                    font-black
                                    tracking-[-2px]
                                "
                            >

                                Learn Anytime,
                                Anywhere

                            </h1>

                            <p
                                className="
                                    mt-5
                                    text-white/90
                                    text-lg
                                    leading-8
                                "
                            >

                                Join thousands of students learning
                                modern digital skills from expert instructors.

                            </p>

                        </div>

                    </motion.div>

                </div>

                {/* RIGHT SIDE */}
                <div
                    className="
                        bg-white
                        rounded-l-[40px]
                        px-10
                        lg:px-16
                        py-16
                        flex
                        items-center
                    "
                >

                    <div className="w-full">

                        {/* LOGO */}
                        <div
                            className="
                                flex
                                items-center
                                gap-4
                                mb-10
                            "
                        >
                        </div>

                        {/* TITLE */}
                        <div className="mb-10">

                            <h1
                                className="
                                    text-[52px]
                                    leading-[58px]
                                    font-black
                                    tracking-[-2px]
                                    text-gray-900
                                "
                            >

                                Welcome

                            </h1>

                            <p
                                className="
                                    mt-4
                                    text-gray-500
                                    text-lg
                                "
                            >

                                Login to continue your learning journey

                            </p>

                        </div>

                        {/* FORM */}
                        <form onSubmit={handleLogin}>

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
                                        h-16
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

                            {/* PASSWORD */}
                            <div className="mb-5">

                                <label
                                    className="
                                        block
                                        mb-3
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
                                        h-16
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

                                    <FaLock
                                        className="
                                            text-gray-400
                                            mr-4
                                        "
                                    />

                                    <input
                                        type="password"
                                        placeholder="Enter your password"

                                        value={password}

                                        onChange={(e) =>
                                            setPassword(e.target.value)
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

                            {/* OPTIONS */}
                            <div
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    mb-8
                                "
                            >

                                <label
                                    className="
                                        flex
                                        items-center
                                        gap-2
                                        text-gray-500
                                        text-sm
                                    "
                                >

                                    <input type="checkbox" />

                                    Remember me

                                </label>

                                <Link
                                    to="/forgot-password"

                                    className="
                                        text-blue-600
                                        font-semibold
                                        text-sm
                                        hover:underline
                                    "
                                >

                                    Forgot Password?

                                </Link>

                            </div>

                            {/* LOGIN BUTTON */}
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
                                    h-16
                                    rounded-2xl
                                    bg-blue-600
                                    hover:bg-blue-700
                                    text-white
                                    font-bold
                                    text-lg
                                    transition
                                    shadow-xl
                                    shadow-blue-200
                                "
                            >

                                {
                                    loading
                                        ? "Loading..."
                                        : "Login"
                                }

                            </motion.button>

                        </form>

                        {/* REGISTER */}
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

                                Don’t have an account?

                                <Link
                                    to="/register"

                                    className="
                                        ml-2
                                        text-blue-600
                                        font-bold
                                        hover:underline
                                    "
                                >

                                    Create Account

                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </motion.div>

        </section>
    );
}