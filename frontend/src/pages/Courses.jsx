import { useEffect, useState } from "react";

import api from "../services/api";

import { motion } from "framer-motion";

import {
    FaSearch,
    FaStar,
    FaUsers,
    FaPlay,
    FaClock
} from "react-icons/fa";

export default function Courses() {

    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [courses, setCourses] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    /*
    |--------------------------------------------------------------------------
    | FETCH COURSES
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        fetchCourses();

    }, []);

    const fetchCourses = async () => {

        try {

            const response =
                await api.get("/courses");

            setCourses(response.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | FILTER COURSES
    |--------------------------------------------------------------------------
    */

    const filteredCourses =
        courses.filter((course) =>

            course.title
                ?.toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    return (

        <section
            className="
                min-h-screen
                bg-[#F8FBFF]
                pt-10
                pb-24
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-6
                "
            >

                {/* FILTERS */}
                <div
                    className="
                        flex
                        flex-wrap
                        gap-4
                        mt-10
                    "
                >

                    {
                        [
                            "All",
                            "Programming",
                            "Design",
                            "Marketing",
                            "Business",
                            "AI"
                        ].map((item, index) => (

                            <button

                                key={index}

                                className="
                                    px-6
                                    h-12
                                    rounded-2xl
                                    bg-white
                                    border
                                    border-gray-100
                                    text-gray-700
                                    font-semibold
                                    hover:bg-blue-600
                                    hover:text-white
                                    transition
                                    shadow-sm
                                "
                            >

                                {item}

                            </button>

                        ))
                    }

                </div>

                {/* COURSES */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-3
                        gap-7
                        mt-14
                    "
                >

                    {
                        loading ? (

                            <h1
                                className="
                                    col-span-full
                                    text-center
                                    text-gray-500
                                    text-lg
                                "
                            >

                                Loading courses...

                            </h1>

                        ) : (

                            filteredCourses.map(
                                (course, index) => (

                                    <motion.div

                                        key={course.id}

                                        initial={{
                                            opacity: 0,
                                            y: 40
                                        }}

                                        whileInView={{
                                            opacity: 1,
                                            y: 0
                                        }}

                                        transition={{
                                            duration: 0.5,
                                            delay:
                                                index * 0.08
                                        }}

                                        viewport={{
                                            once: true
                                        }}

                                        whileHover={{
                                            y: -8
                                        }}

                                        className="
                                            group
                                            bg-white
                                            rounded-[30px]
                                            overflow-hidden
                                            border
                                            border-gray-100
                                            shadow-sm
                                            hover:shadow-xl
                                            transition-all
                                        "
                                    >

                                        {/* IMAGE */}
                                        <div
                                            className="
                                                relative
                                                overflow-hidden
                                            "
                                        >

                                        <img
                                            src={
                                                course.thumbnail
                                                    ? `http://127.0.0.1:8000/storage/${course.thumbnail}`
                                                    : "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                                            }

                                            alt={course.title}

                                            className="
                                                w-full
                                                h-[230px]
                                                object-cover
                                                group-hover:scale-105
                                                transition
                                                duration-700
                                            "
                                        />

                                            {/* OVERLAY */}
                                            <div
                                                className="
                                                    absolute
                                                    inset-0
                                                    bg-gradient-to-t
                                                    from-black/50
                                                    to-transparent
                                                "
                                            />

                                            {/* PLAY */}
                                            <button
                                                className="
                                                    absolute
                                                    top-5
                                                    right-5
                                                    w-12
                                                    h-12
                                                    rounded-full
                                                    bg-white/20
                                                    backdrop-blur-xl
                                                    flex
                                                    items-center
                                                    justify-center
                                                    text-white
                                                "
                                            >

                                                <FaPlay />

                                            </button>

                                            {/* CATEGORY */}
                                            <div
                                                className="
                                                    absolute
                                                    left-5
                                                    bottom-5
                                                    px-4
                                                    py-2
                                                    rounded-full
                                                    bg-blue-600
                                                    text-white
                                                    text-sm
                                                    font-semibold
                                                "
                                            >

                                                Programming

                                            </div>

                                        </div>

                                        {/* CONTENT */}
                                        <div className="p-6">

                                            {/* TOP */}
                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    justify-between
                                                "
                                            >

                                                {/* RATING */}
                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                        text-yellow-500
                                                    "
                                                >

                                                    <FaStar />

                                                    <span
                                                        className="
                                                            font-bold
                                                            text-gray-800
                                                        "
                                                    >

                                                        4.9

                                                    </span>

                                                </div>

                                                {/* HOURS */}
                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                        text-gray-400
                                                        text-sm
                                                    "
                                                >

                                                    <FaClock />

                                                    12 Hours

                                                </div>

                                            </div>

                                            {/* TITLE */}
                                            <h2
                                                className="
                                                    mt-5
                                                    text-[24px]
                                                    leading-[34px]
                                                    font-black
                                                    text-gray-900
                                                    line-clamp-2
                                                "
                                            >

                                                {course.title}

                                            </h2>

                                            {/* DESC */}
                                            <p
                                                className="
                                                    mt-4
                                                    text-gray-500
                                                    leading-8
                                                    line-clamp-3
                                                "
                                            >

                                                {
                                                    course.description
                                                }

                                            </p>

                                            {/* STUDENTS */}
                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-3
                                                    mt-6
                                                    text-gray-500
                                                    text-sm
                                                "
                                            >

                                                <FaUsers />

                                                1.2K Students

                                            </div>

                                            {/* FOOTER */}
                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    justify-between
                                                    mt-8
                                                "
                                            >

                                                {/* PRICE */}
                                                <div>

                                                    <p
                                                        className="
                                                            text-sm
                                                            text-gray-400
                                                        "
                                                    >

                                                        Price

                                                    </p>

                                                    <h3
                                                        className="
                                                            text-[28px]
                                                            font-black
                                                            text-blue-600
                                                        "
                                                    >

                                                        $
                                                        {
                                                            course.price
                                                        }

                                                    </h3>

                                                </div>

                                                {/* BUTTON */}
                                                <button
                                                    className="
                                                        h-12
                                                        px-6
                                                        rounded-xl
                                                        bg-gradient-to-r
                                                        from-blue-600
                                                        to-indigo-600
                                                        text-white
                                                        font-semibold
                                                        hover:scale-105
                                                        transition
                                                    "
                                                >

                                                    Enroll

                                                </button>

                                            </div>

                                        </div>

                                    </motion.div>

                                )
                            )
                        )
                    }

                </div>

            </div>

        </section>
    );
}