import { motion } from "framer-motion";

import {
    FaPlay,
    FaArrowRight,
    FaUsers,
    FaBookOpen,
    FaChalkboardTeacher
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function HeroSection() {

    return (

        <section
            className="
                relative
                overflow-hidden
                bg-gradient-to-br
                from-[#F8FBFF]
                via-white
                to-[#EEF4FF]
                pt-24
                lg:pt-32
                pb-24
            "
        >

            {/* BACKGROUND BLUR */}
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

            {/* FLOATING CIRCLE */}
            <motion.div

                animate={{
                    y: [0, -20, 0]
                }}

                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}

                className="
                    hidden
                    lg:block
                    absolute
                    top-[140px]
                    right-[14%]
                    w-24
                    h-24
                    rounded-full
                    bg-gradient-to-br
                    from-blue-400
                    to-indigo-500
                    opacity-20
                    blur-xl
                "
            />

            <div
                className="
                    relative
                    max-w-7xl
                    mx-auto
                    px-6
                    grid
                    lg:grid-cols-2
                    gap-16
                    items-center
                "
            >

                {/* LEFT CONTENT */}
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
                        duration: 0.8
                    }}

                >
                    {/* TITLE */}
                    <motion.h1

                        initial={{
                            opacity: 0,
                            y: 30
                        }}

                        animate={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            delay: 0.3
                        }}

                        className="
                            text-[48px]
                            lg:text-[72px]
                            leading-[1.05]
                            font-black
                            tracking-[-3px]
                            text-gray-900
                        "
                    >

                        ស្វាគមន៏មកកាន់
                        <br />

                        <span
                            className="
                                bg-gradient-to-r
                                from-blue-600
                                to-indigo-600
                                bg-clip-text
                                text-transparent
                            "
                        >

                            គេហទំព័រ<br></br>
                            សិក្សាឌីជីថល

                        </span>

                    </motion.h1>

                    {/* DESCRIPTION */}
                    <motion.p

                        initial={{
                            opacity: 0,
                            y: 20
                        }}

                        animate={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            delay: 0.5
                        }}

                        className="
                            mt-8
                            text-gray-500
                            text-[18px]
                            leading-9
                            max-w-[620px]
                        "
                    >

                        Master technology, business, and creative
                        skills with interactive courses taught by
                        expert instructors from anywhere.

                    </motion.p>

                    {/* BUTTONS */}
                    <motion.div

                        initial={{
                            opacity: 0,
                            y: 20
                        }}

                        animate={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            delay: 0.7
                        }}

                        className="
                            flex
                            flex-wrap
                            items-center
                            gap-5
                            mt-10
                        "
                    >

                        {/* START */}
                        <motion.div

                            whileHover={{
                                scale: 1.04
                            }}

                            whileTap={{
                                scale: 0.97
                            }}
                        >

                            <Link
                                to="/courses"

                                className="
                                    h-16
                                    px-9
                                    rounded-2xl
                                    bg-gradient-to-r
                                    from-blue-600
                                    to-indigo-600
                                    text-white
                                    font-bold
                                    flex
                                    items-center
                                    gap-3
                                    shadow-[0_20px_50px_rgba(37,99,235,0.25)]
                                "
                            >

                                Start Learning

                                <FaArrowRight />

                            </Link>

                        </motion.div>

                        {/* WATCH */}
                        <motion.button

                            whileHover={{
                                scale: 1.03
                            }}

                            whileTap={{
                                scale: 0.96
                            }}

                            className="
                                h-16
                                px-8
                                rounded-2xl
                                bg-white
                                border
                                border-gray-200
                                flex
                                items-center
                                gap-4
                                font-semibold
                                text-gray-700
                                shadow-sm
                            "
                        >

                            <div
                                className="
                                    w-11
                                    h-11
                                    rounded-full
                                    bg-blue-100
                                    flex
                                    items-center
                                    justify-center
                                    text-blue-600
                                "
                            >

                                <FaPlay size={13} />

                            </div>

                            Watch Demo

                        </motion.button>

                    </motion.div>

                </motion.div>

                {/* RIGHT IMAGE */}
                <motion.div

                    initial={{
                        opacity: 0,
                        x: 60
                    }}

                    animate={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: 1
                    }}

                    className="
                        relative
                        flex
                        justify-center
                    "
                >

                    {/* MAIN IMAGE */}
                    <motion.div

                        animate={{
                            y: [0, -12, 0]
                        }}

                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}

                        className="
                            relative
                            z-10
                            w-full
                            max-w-[560px]
                        "
                    >

                        <img
                            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop"

                            alt="students"

                            className="
                                w-full
                                rounded-[40px]
                                shadow-[0_30px_80px_rgba(0,0,0,0.12)]
                            "
                        />

                    </motion.div>

                    {/* FLOATING CARD */}
                    <motion.div

                        animate={{
                            y: [0, -10, 0]
                        }}

                        transition={{
                            duration: 4,
                            repeat: Infinity
                        }}

                        className="
                            absolute
                            left-0
                            bottom-10
                            bg-white
                            rounded-3xl
                            shadow-[0_20px_60px_rgba(0,0,0,0.10)]
                            p-5
                            flex
                            items-center
                            gap-4
                            z-20
                        "
                    >

                        <div
                            className="
                                w-14
                                h-14
                                rounded-2xl
                                bg-blue-100
                                flex
                                items-center
                                justify-center
                                text-blue-600
                                text-2xl
                            "
                        >

                            📚

                        </div>
                    </motion.div>

                    {/* FLOATING SMALL CARD */}
                    <motion.div

                        animate={{
                            y: [0, 12, 0]
                        }}

                        transition={{
                            duration: 5,
                            repeat: Infinity
                        }}

                        className="
                            absolute
                            top-10
                            right-0
                            bg-white
                            rounded-3xl
                            shadow-[0_20px_60px_rgba(0,0,0,0.10)]
                            px-6
                            py-5
                            z-20
                        "
                    >

                        <div
                            className="
                                flex
                                items-center
                                gap-4
                            "
                        >

                            <div
                                className="
                                    w-14
                                    h-14
                                    rounded-2xl
                                    bg-green-100
                                    flex
                                    items-center
                                    justify-center
                                    text-2xl
                                "
                            >

                                🎓

                            </div>



                        </div>

                    </motion.div>

                </motion.div>

            </div>

        </section>
    );
}