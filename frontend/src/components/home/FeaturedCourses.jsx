import { useEffect, useState } from "react";

import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";

import {
    Navigation,
    Pagination,
    Autoplay
} from "swiper/modules";

import {
    FaPlay,
    FaStar
} from "react-icons/fa";

import { motion } from "framer-motion";

import "swiper/css";

import "swiper/css/navigation";

import "swiper/css/pagination";

export default function FeaturedCourses() {

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    const [courses, setCourses] = useState([]);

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

            const response = await axios.get(
                "http://127.0.0.1:8000/api/courses"
            );

            setCourses(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <section
            className="
                relative
                py-24
                bg-gradient-to-b
                from-[#F8FAFC]
                via-white
                to-[#EFF6FF]
                overflow-hidden
            "
        >

            {/* BACKGROUND GLOW */}
            <div
                className="
                    absolute
                    top-[-150px]
                    left-[-150px]
                    w-[400px]
                    h-[400px]
                    rounded-full
                    bg-blue-100/60
                    blur-3xl
                "
            />

            <div
                className="
                    absolute
                    bottom-[-150px]
                    right-[-150px]
                    w-[400px]
                    h-[400px]
                    rounded-full
                    bg-indigo-100/60
                    blur-3xl
                "
            />

            <div
                className="
                    relative
                    max-w-[1450px]
                    mx-auto
                    px-6
                "
            >

                {/* TOP */}
                <motion.div

                    initial={{
                        opacity: 0,
                        y: 40
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}

                    transition={{
                        duration: 0.8
                    }}

                    className="
                        flex
                        justify-between
                        items-end
                        mb-14
                    "
                >

                    <div>

                        
                        <h4
                            className="
                                text-[30px]
                                leading-[60px]
                                font-black
                                tracking-[-2px]
                                text-gray-900
                            "
                        >

                            វគ្គសិក្សាថ្មីៗ

                        </h4>

                        <p
                            className="
                                text-gray-500
                                mt-4
                                text-lg
                            "
                        >

                            រៀនជំនាញពីសេសៗពីគ្រូជំនាញ

                        </p>

                    </div>

                 <a 
                     href="/courses"
                     className="
                            flex
                            items-center
                            gap-2
                            text-blue-600
                            font-semibold
                            hover:text-blue-700
                            transition
                            CURSOR-POINTER
                     "
                 >
                   មើលវគ្គសិក្សាទាំងអស់
                 </a>

                </motion.div>

                {/* SLIDER */}
                <Swiper

                    modules={[
                        Navigation,
                        Pagination,
                        Autoplay
                    ]}

                    spaceBetween={30}

                    slidesPerView={4}

                    loop={true}

                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false
                    }}

                    pagination={{
                        clickable: true
                    }}

                    navigation={true}

                    breakpoints={{

                        320: {
                            slidesPerView: 1
                        },

                        640: {
                            slidesPerView: 2
                        },

                        1024: {
                            slidesPerView: 3
                        },

                        1400: {
                            slidesPerView: 4
                        }

                    }}
                >

                    {
                        courses.map((course, index) => (

                            <SwiperSlide key={course.id}>

                                {/* CARD */}
                                <motion.div

                                    initial={{
                                        opacity: 0,
                                        y: 30
                                    }}

                                    whileInView={{
                                        opacity: 1,
                                        y: 0
                                    }}

                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.1
                                    }}

                                    whileHover={{
                                        y: -6
                                    }}

                                    className="
                                        group
                                        bg-white
                                        rounded-[28px]
                                        overflow-hidden
                                        border
                                        border-gray-100
                                        hover:border-blue-100
                                        shadow-sm
                                        hover:shadow-xl
                                        transition-all
                                        duration-300
                                        CURSOR-POINTER
                                    "
                                >

                                    {/* IMAGE */}
                                    <div
                                        className="
                                            relative
                                            h-[230px]
                                            overflow-hidden
                                            bg-[#F8FAFC]
                                            CURSOR-POINTER
                                        "
                                    >

                                        <img
                                            src={`http://127.0.0.1:8000/storage/${course.thumbnail}`}

                                            alt=""

                                            className="
                                                w-full
                                                h-full
                                                object-cover
                                                group-hover:scale-105
                                                transition
                                                duration-500
                                                CURSOR-POINTER
                                            "
                                        />

                                        {/* PRICE */}
                                        <div
                                            className="
                                                absolute
                                                top-5
                                                left-5
                                                px-4
                                                py-2
                                                rounded-2xl
                                                bg-white/95
                                                backdrop-blur-md
                                                text-blue-600
                                                font-bold
                                                shadow-md
                                            "
                                        >

                                            ${course.price}

                                        </div>

                                    </div>

                                    {/* CONTENT */}
                                    <div className="p-6">

                                        {/* CATEGORY */}
                                        <p
                                            className="
                                                text-blue-600
                                                font-semibold
                                                text-sm
                                                mb-3
                                                CURSOR-POINTER
                                            "
                                        >

                                            {course.category}

                                        </p>

                                        {/* TITLE */}
                                        <h5
                                            className="
                                                text-[24px]
                                                leading-[34px]
                                                font-bold
                                                text-gray-900
                                                line-clamp-2
                                                min-h-[70px]
                                                group-hover:text-blue-600
                                                transition
                                            "
                                        >

                                            {course.title}

                                        </h5>

                                        {/* DESCRIPTION */}
                                        <p
                                            className="
                                                mt-3
                                                text-gray-500
                                                leading-7
                                                line-clamp-2
                                            "
                                        >

                                            {course.description}

                                        </p>

                                        {/* FOOTER */}
                                        <div
                                            className="
                                                flex
                                                items-center
                                                justify-between
                                                mt-6
                                            "
                                        >

                                            {/* RATING */}
                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-2
                                                "
                                            >

                                                <FaStar
                                                    className="
                                                        text-yellow-400
                                                    "
                                                />

                                                <span
                                                    className="
                                                        font-semibold
                                                        text-gray-700
                                                    "
                                                >

                                                    5.0

                                                </span>

                                            </div>

                                            {/* BUTTON */}
                                            <button
                                                className="
                                                    h-11
                                                    px-5
                                                    rounded-xl
                                                    bg-blue-600
                                                    hover:bg-blue-700
                                                    text-white
                                                    font-semibold
                                                    transition
                                                    CURSOR-POINTER
                                                "
                                            >

                                                ចូលមើល

                                            </button>

                                        </div>

                                    </div>

                                </motion.div>

                            </SwiperSlide>

                        ))
                    }

                </Swiper>

            </div>

        </section>
    );
}