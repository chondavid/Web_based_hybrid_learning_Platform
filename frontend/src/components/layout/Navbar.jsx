import { Link, useNavigate,NavLink  } from "react-router-dom";

import { useEffect, useState } from "react";
import { FaAccusoft, FaAdjust, FaCircle, FaGgCircle, FaSignOutAlt } from "react-icons/fa";
import {
    FaHome,
    FaBookOpen,
    FaUserGraduate,
    FaSearch,
    FaBell,
    FaUser,
    FaVideo,
} from "react-icons/fa";

import { motion } from "framer-motion";

export default function Navbar() {

    /*
    |--------------------------------------------------------------------------
    | NAVIGATE
    |--------------------------------------------------------------------------
    */

    const navigate = useNavigate();

    /*
    |--------------------------------------------------------------------------
    | USER STATE
    |--------------------------------------------------------------------------
    */

    const [user, setUser] = useState(null);

    /*
    |--------------------------------------------------------------------------
    | GET USER
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const checkUser = () => {
    
            const storedUser =
                JSON.parse(localStorage.getItem("user"));
    
            setUser(storedUser);
        };
    
        checkUser();
    
        window.addEventListener(
            "storage",
            checkUser
        );
    
        return () => {
    
            window.removeEventListener(
                "storage",
                checkUser
            );
        };
    
    }, []);

    /*
    |--------------------------------------------------------------------------
    | LOGOUT
    |--------------------------------------------------------------------------
    */

    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/login");

        window.location.reload();
    };

    return (

        <motion.header

            initial={{
                y: -100,
                opacity: 0
            }}

            animate={{
                y: 0,
                opacity: 1
            }}

            transition={{
                duration: 0.8
            }}

            className="
                sticky
                top-0
                z-50
                bg-white/80
                backdrop-blur-2xl
                border-b
                border-gray-100
            "
        >

            <div
                className="
                    max-w-[1450px]
                    mx-auto
                    h-[90px]
                    px-8
                    flex
                    items-center
                    justify-between
                "
            >

                {/* LEFT */}
                <div
                    className="
                        flex
                        items-center
                        gap-14
                    "
                >

                    {/* LOGO */}
                    <Link
                        to="/"

                        className="
                            flex
                            items-center
                            gap-3
                            lg:gap-4
                            whitespace-nowrap
                            shrink-0
                        "
                    >

                        {/* ICON */}
                        <motion.div

                            whileHover={{
                                rotate: 8,
                                scale: 1.08
                            }}

                            transition={{
                                type: "spring",
                                stiffness: 300
                            }}

                            className="
                                w-[52px]
                                h-[52px]
                                lg:w-[58px]
                                lg:h-[58px]
                                rounded-[20px]
                                bg-gradient-to-br
                                from-blue-500
                                via-blue-600
                                to-blue-700
                                flex
                                items-center
                                justify-center
                                shadow-[0_12px_30px_rgba(37,99,235,0.22)]
                                shrink-0
                            "
                        >

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="
                                    w-6
                                    h-6
                                    lg:w-7
                                    lg:h-7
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

                        </motion.div>

                        {/* TEXT */}
                        <div
                            className="
                                leading-tight
                                whitespace-nowrap
                            "
                        >

                            <h1
                                className="
                                    text-[24px]
                                    lg:text-[30px]
                                    font-black
                                    text-gray-900
                                    tracking-[-1px]
                                    leading-none
                                "
                            >

                                DRC Learn

                            </h1>

                            <p
                                className="
                                    text-[13px]
                                    lg:text-[15px]
                                    text-gray-500
                                    font-medium
                                    mt-1
                                "
                            >

                                Hybrid Learning Platform

                            </p>

                        </div>

                    </Link>

                    {/* MENU */}
                    <nav
                        className="
                            hidden
                            xl:flex
                            items-center
                            gap-2
                        "
                    >

                        {/* HOME */}
                        <motion.div
                    whileHover={{
                        y: -2
                    }}
                >

                <NavLink
                    to="/"

                    className={({ isActive }) =>

                        `
                        flex
                        items-center
                        gap-2
                        px-5
                        h-12
                        rounded-2xl
                        font-bold
                        whitespace-nowrap
                        transition-all
                        duration-300

                        ${

                            isActive

                                ?

                                `
                                bg-blue-100
                                text-blue-600
                                shadow-sm
                                `

                                :

                                `
                                text-gray-700
                                hover:bg-gray-50
                                hover:text-blue-600
                                `
                        }
                        `
                    }
                >

                    <FaHome size={15} />

                    <span>
                        ទំព័រដើម
                    </span>
                    

                </NavLink>

                </motion.div>

                <motion.div
                    whileHover={{
                        y: -2
                    }}
                >

                    <NavLink
                        to="/courses"

                        className={({ isActive }) =>

                            `
                            flex
                            items-center
                            gap-2
                            px-5
                            h-12
                            rounded-2xl
                            font-bold
                            hover:bg-gray-50
                            hover:text-blue-600
                            whitespace-nowrap
                            transition-all
                            duration-300


                            ${

                                isActive

                                    ?

                                    `
                                    bg-blue-100
                                    text-blue-600
                                    `

                                    :

                                    `
                                    text-gray-700
                                    hover:bg-gray-50
                                    `
                            }
                            `
                        }
                    >

                        <FaVideo size={15} />

                        វគ្គសិក្សា

                    </NavLink>
                </motion.div>
                        {/* COURSES */}
                        <motion.div
                            whileHover={{
                                y: -2
                            }}
                        >

                    ​   <NavLink
                        to="/book"

                        className={({ isActive }) =>

                            `
                            flex
                            items-center
                            gap-2
                            px-5
                            h-12
                            rounded-2xl
                            font-bold
                            hover:bg-gray-50
                            hover:text-blue-600
                            whitespace-nowrap
                            transition-all
                            duration-300
                            ${

                                isActive

                                    ?

                                    `
                                    bg-blue-100
                                    text-blue-600
                                    `

                                    :

                                    `
                                    text-gray-700
                                    hover:b-gray-50
                                    `
                            }
                            `
                        }
                    >

                        <FaBookOpen size={15} />

                        សៀវភៅ

                        </NavLink>

                    </motion.div>

                    {/* Category*/}
                    <NavLink
                        to="/category"

                        className={({ isActive }) =>

                            `
                            flex
                            items-center
                            gap-2
                            px-5
                            h-12
                            rounded-2xl
                            font-bold
                            hover:bg-gray-50
                            hover:text-blue-600
                            whitespace-nowrap
                            transition-all
                            duration-300

                            ${

                                isActive

                                    ?

                                    `
                                    bg-blue-100
                                    text-blue-600
                                    `

                                    :

                                    `
                                    text-gray-700
                                    hover:bg-gray-50
                                    `
                            }
                            `
                        }
                    >

                        <FaVideo size={15} />

                        Category

                    </NavLink>
                        {/* INSTRUCTORS */}
                        <motion.div
                            whileHover={{
                                y: -2
                            }}
                        >

                    <NavLink
                        to="/instructor"

                        className={({ isActive }) =>

                            `
                            flex
                            items-center
                            gap-2
                            px-5
                            h-12
                            rounded-2xl
                            font-bold
                            hover:bg-gray-50
                            hover:text-blue-600
                            whitespace-nowrap
                            transition-all
                            duration-300

                            ${

                                isActive

                                    ?

                                    `
                                    bg-blue-100
                                    text-blue-600
                                    `

                                    :

                                    `
                                    text-gray-700
                                    hover:b-gray-50
                                    `
                            }
                            `
                        }
                    >

                        <FaUserGraduate size={15} />

                        Instrcutor

                    </NavLink>
                    

                        </motion.div>

                    </nav>

                </div>

                
                {/* About */}
                {/* <NavLink
                        to="/about"

                        className={({ isActive }) =>

                            `
                            flex
                                    items-center
                                    gap-2
                                    px-5
                                    h-12
                                    rounded-2xl
                                    text-gray-700
                                    hover:bg-gray-50
                                    hover:text-blue-600
                                    font-semibold
                                    transition

                            ${

                                isActive

                                    ?

                                    `
                                    bg-blue-100
                                    text-blue-600
                                    `

                                    :

                                    `
                                    text-gray-700
                                    hover:bg-gray-50
                                    `
                            }
                            `
                        }
                    >

                        <FaGgCircle size={15} />

                        About

                    </NavLink> */}

                   

                {/* RIGHT */}
                <div
                    className="
                        flex
                        items-center
                        gap-5
                    "
                >

                    {/* SEARCH */}
                    <motion.div

                        whileHover={{
                            scale: 1.02
                        }}

                        className="
                            hidden
                            lg:flex
                            items-center
                            h-[56px]
                            w-[220px]
                            bg-gray-50
                            rounded-2xl
                            px-5
                            border
                            border-gray-100
                            shadow-sm
                        "
                    >

                        <FaSearch
                            className="
                                text-gray-400
                                text-sm
                            "
                        />

                        <input
                            type="text"

                            placeholder="Search courses..."

                            className="
                                flex-1
                                bg-transparent
                                outline-none
                                px-4
                                text-[15px]
                                font-medium
                                text-gray-700
                                placeholder:text-gray-400
                            "
                        />

                    </motion.div>

                    {/* USER */}
                    {
                        user ? (

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-4
                                "
                            >

                                {/* NOTIFICATION */}
                                <button
                                    className="
                                        w-11
                                        h-11
                                        rounded-full
                                        flex
                                        items-center
                                        justify-center
                                        text-gray-600
                                        hover:bg-gray-100
                                        transition
                                        text-lg
                                    "
                                >

                                    <FaBell />

                                </button>

                                {/* PROFILE DROPDOWN */}
                                <div className="relative group">

                                    {/* PROFILE BUTTON */}
                                    <button
                                        className="
                                            w-12
                                            h-12
                                            rounded-full
                                            bg-[#EEF2FF]
                                            flex
                                            items-center
                                            justify-center
                                            text-[#4F46E5]
                                            text-lg
                                            overflow-hidden
                                            hover:scale-105
                                            transition
                                        "
                                    >

                                        <FaUser />

                                    </button>

                                    {/* DROPDOWN */}
                                    <div
                                        className="
                                            absolute
                                            right-0
                                            top-[58px]
                                            w-[230px]
                                            bg-white
                                            rounded-2xl
                                            shadow-[0_10px_40px_rgba(0,0,0,0.08)]
                                            border
                                            border-gray-100
                                            opacity-0
                                            invisible
                                            translate-y-2
                                            group-hover:opacity-100
                                            group-hover:visible
                                            group-hover:translate-y-0
                                            transition-all
                                            duration-300
                                            overflow-hidden
                                            z-50
                                        "
                                    >

                                        {/* USER INFO */}
                                        <div
                                            className="
                                                px-5
                                                py-4
                                                border-b
                                                border-gray-100
                                                bg-gray-50
                                            "
                                        >

                                            <h3
                                                className="
                                                    font-bold
                                                    text-gray-900
                                                    truncate
                                                "
                                            >

                                                {user.name}

                                            </h3>

                                            <p
                                                className="
                                                    text-sm
                                                    text-gray-500
                                                    mt-1
                                                    truncate
                                                "
                                            >

                                                {user.email}

                                            </p>

                                        </div>

                                        {/* PROFILE */}
                                        <Link
                                            to="/profile"

                                            className="
                                                flex
                                                items-center
                                                gap-3
                                                px-5
                                                py-4
                                                hover:bg-gray-50
                                                transition
                                                text-gray-700
                                                font-medium
                                            "
                                        >

                                            <FaUser />

                                            My Profile

                                        </Link>

                                        {/* LOGOUT */}
                                        <button

                                        onClick={handleLogout}

                                        className="
                                            w-full
                                            flex
                                            items-center
                                            gap-3
                                            px-5
                                            py-4
                                            hover:bg-red-50
                                            transition
                                            text-red-500
                                            font-medium
                                        "
                                        >

                                    <FaSignOutAlt size={16} />

                Logout

                </button>

                                                    </div>

                                                </div>

                                            </div>

                                        ) : (

                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-4
                                                "
                                            >

                                                {/* LOGIN */}
                                                <Link
                                                    to="/login"

                                                    className="
                                                        h-12
                                                        px-7
                                                        rounded-2xl
                                                        border
                                                        border-gray-200
                                                        flex
                                                        items-center
                                                        justify-center
                                                        font-semibold
                                                        text-gray-700
                                                        hover:bg-gray-50
                                                        transition
                                                    "
                                                >

                                                    Login

                                                </Link>

                                                {/* SIGNUP */}
                                                <Link
                                                    to="/register"

                                                    className="
                                                        h-12
                                                        px-8
                                                        rounded-2xl
                                                        bg-gradient-to-r
                                                        from-blue-600
                                                        to-blue-700
                                                        text-white
                                                        font-bold
                                                        flex
                                                        shrink-0
                                                        items-center
                                                        justify-center
                                                        shadow-[0_15px_40px_rgba(37,99,235,0.25)]
                                                    "
                                                >

                                                    ចុះឈ្មោះ

                                                </Link>

                                            </div>
                                        )
                                    }

                                </div>

                            </div>

                </motion.header>
            );
}