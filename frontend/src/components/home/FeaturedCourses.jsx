import {
    useEffect,
    useState,
    useRef
} from "react";

import axios from "axios";

import {
    Swiper,
    SwiperSlide
} from "swiper/react";

import {
    Navigation,
    Pagination,
    Autoplay
} from "swiper/modules";

import {
    FaPlay,
    FaStar,
    FaArrowRight
} from "react-icons/fa";

import {
    motion,
    useInView,
    AnimatePresence
} from "framer-motion";

import {
    useNavigate
} from "react-router-dom";

import Swal from "sweetalert2";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

/*
|--------------------------------------------------------------------------
| PARTICLES
|--------------------------------------------------------------------------
*/
function FloatingParticles() {

    const particles = Array.from(
        { length: 18 },
        (_, i) => ({

            id: i,

            x: Math.random() * 100,

            size: 2 + Math.random() * 4,

            duration: 5 + Math.random() * 8,

            delay: Math.random() * 10,

            opacity: 0.15 + Math.random() * 0.35,

            color:
                Math.random() > 0.5
                    ? "99,102,241"
                    : "139,92,246",
        })
    );

    return (

        <div
            className="
                absolute
                inset-0
                pointer-events-none
                overflow-hidden
            "
        >

            {
                particles.map((p) => (

                    <motion.div

                        key={p.id}

                        className="
                            absolute
                            rounded-full
                        "

                        style={{

                            left: `${p.x}%`,

                            bottom: -10,

                            width: p.size,

                            height: p.size,

                            background:
                                `rgba(${p.color}, ${p.opacity})`,
                        }}

                        animate={{

                            y: [-10, -280, -10],

                            opacity: [
                                0,
                                p.opacity,
                                p.opacity * 0.5,
                                0
                            ],

                            scale: [
                                0,
                                1,
                                1.3,
                                0
                            ],
                        }}

                        transition={{

                            duration: p.duration,

                            delay: p.delay,

                            repeat: Infinity,

                            ease: "easeInOut",
                        }}
                    />
                ))
            }

        </div>
    );
}

/*
|--------------------------------------------------------------------------
| SKELETON
|--------------------------------------------------------------------------
*/
function SkeletonCard() {

    return (

        <div
            className="
                bg-white
                rounded-[28px]
                overflow-hidden
                border
                border-gray-100
                shadow-sm
            "
        >

            <div
                className="
                    h-[10px]
                    bg-gray-100
                "
            />

            <div className="p-6 space-y-3">

                <div
                    className="
                        h-3
                        w-1/3
                        bg-gray-100
                        rounded-full
                    "
                />

                <div
                    className="
                        h-5
                        w-4/5
                        bg-gray-100
                        rounded-full
                    "
                />

                <div
                    className="
                        h-4
                        w-full
                        bg-gray-100
                        rounded-full
                    "
                />

            </div>

        </div>
    );
}

/*
|--------------------------------------------------------------------------
| STAR RATING
|--------------------------------------------------------------------------
*/
function StarRating({
    rating = 5,
    inView
}) {

    return (

        <div
            className="
                flex
                items-center
                gap-1.5
            "
        >

            <div className="flex gap-0.5">

                {
                    Array.from(
                        { length: 5 }
                    ).map((_, i) => (

                        <motion.div

                            key={i}

                            initial={{
                                scale: 0,
                                rotate: -30,
                                opacity: 0
                            }}

                            animate={
                                inView

                                    ?

                                    {
                                        scale: 1,
                                        rotate: 0,
                                        opacity: 1
                                    }

                                    :

                                    {}
                            }

                            transition={{

                                delay:
                                    0.6 + i * 0.08,

                                type: "spring",

                                stiffness: 400,

                                damping: 12,
                            }}
                        >

                            <FaStar
                                className="
                                    text-amber-400
                                    text-[11px]
                                "
                            />

                        </motion.div>
                    ))
                }

            </div>

            <span
                className="
                    text-sm
                    font-bold
                    text-gray-700
                "
            >

                {rating.toFixed(1)}

            </span>

        </div>
    );
}

/*
|--------------------------------------------------------------------------
| COURSE CARD
|--------------------------------------------------------------------------
*/
function CourseCard({
    course,
    index
}) {

    /*
    |--------------------------------------------------------------------------
    | NAVIGATE
    |--------------------------------------------------------------------------
    */

    const navigate =
        useNavigate();

    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [enrolledCourses,
    setEnrolledCourses]

    = useState([]);

    const [ripple,
    setRipple]

    = useState(false);

    /*
    |--------------------------------------------------------------------------
    | FETCH ENROLLMENTS
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const token =
            localStorage.getItem("token");

        /*
        |--------------------------------------------------------------------------
        | NOT LOGIN
        |--------------------------------------------------------------------------
        */

        if (!token) return;

        fetchEnrollments();

    }, []);

    /*
    |--------------------------------------------------------------------------
    | GET ENROLLMENTS
    |--------------------------------------------------------------------------
    */

    const fetchEnrollments =
    async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(

                    "http://127.0.0.1:8000/api/my-enrollments",

                    {
                        headers: {

                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            /*
            |--------------------------------------------------------------------------
            | SAVE COURSE IDS
            |--------------------------------------------------------------------------
            */

            const ids =
                response.data.map(

                    (item) =>
                        item.course_id
                );

            setEnrolledCourses(ids);

        } catch (error) {

            console.log(error);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | HANDLE ENROLL
    |--------------------------------------------------------------------------
    */

    const handleEnroll =
    async () => {

        /*
        |--------------------------------------------------------------------------
        | RIPPLE
        |--------------------------------------------------------------------------
        */

        setRipple(true);

        setTimeout(() => {

            setRipple(false);

        }, 500);

        /*
        |--------------------------------------------------------------------------
        | CHECK TOKEN
        |--------------------------------------------------------------------------
        */

        const token =
            localStorage.getItem("token");

        /*
        |--------------------------------------------------------------------------
        | USER NOT LOGIN
        |--------------------------------------------------------------------------
        */

        if (!token) {

            Swal.fire({

                icon: "warning",

                title:
                    "Create Account Required",

                text:
                    "Please create account first.",

                confirmButtonColor:
                    "#2563EB"
            });

            navigate("/register");

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | ALREADY ENROLLED
        |--------------------------------------------------------------------------
        */

        if (
            enrolledCourses.includes(
                course.id
            )
        ) {

            navigate(
                `/lesson/${course.id}`
            );

            return;
        }

        try {

            /*
            |--------------------------------------------------------------------------
            | ENROLL API
            |--------------------------------------------------------------------------
            */

            await axios.post(

                `http://127.0.0.1:8000/api/enroll/${course.id}`,

                {},

                {
                    headers: {

                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            /*
            |--------------------------------------------------------------------------
            | UPDATE UI
            |--------------------------------------------------------------------------
            */

            setEnrolledCourses(

                (prev) => [

                    ...prev,

                    course.id
                ]
            );

            /*
            |--------------------------------------------------------------------------
            | SUCCESS ALERT
            |--------------------------------------------------------------------------
            */

            Swal.fire({

                icon: "success",

                title:
                    "Enroll Success",

                text:
                    "Welcome to the course.",

                confirmButtonColor:
                    "#2563EB"
            });

        } catch (error) {

            console.log(error);

            Swal.fire({

                icon: "error",

                title:
                    "Error",

                text:
                    "Something went wrong."
            });
        }
    };

    /*
    |--------------------------------------------------------------------------
    | UI
    |--------------------------------------------------------------------------
    */

    return (

        <motion.div
            className="
                bg-white
                rounded-[28px]
                overflow-hidden
                border
                border-gray-100
                shadow-sm
            "
        >

            {/* IMAGE */}
            <div
                className="
                    relative
                    h-[230px]
                    overflow-hidden
                "
            >

                <img

                    src={`http://127.0.0.1:8000/storage/${course.thumbnail}`}

                    alt={course.title}

                    className="
                        w-full
                        h-full
                        object-cover
                    "
                />

                {/* PRICE */}
                <div
                    className="
                        absolute
                        top-4
                        left-4
                        px-3
                        py-1.5
                        rounded-2xl
                        bg-white
                        text-indigo-600
                        font-bold
                        text-sm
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
                        text-indigo-600
                        font-bold
                        text-[11px]
                        tracking-widest
                        uppercase
                        mb-2
                    "
                >

                    {course.category}

                </p>

                {/* TITLE */}
                <h5
                    className="
                        text-[20px]
                        leading-[30px]
                        font-black
                        text-gray-900
                    "
                >

                    {course.title}

                </h5>

                {/* DESCRIPTION */}
                <p
                    className="
                        mt-2
                        text-gray-400
                        text-sm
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
                        mt-5
                        pt-4
                        border-t
                        border-gray-50
                    "
                >

                    {/* STARS */}
                    <div
                        className="
                            flex
                            items-center
                            gap-1
                            text-amber-400
                        "
                    >

                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />

                        <span
                            className="
                                text-gray-700
                                text-sm
                                font-bold
                                ml-1
                            "
                        >

                            5.0

                        </span>

                    </div>

                    {/* BUTTON */}
                    <motion.button

                        onClick={() =>
                            navigate(
                                `/CourseDetail/${course.id}`
                            )
                        }

                        className="
                            h-11
                            px-5
                            rounded-xl
                            bg-indigo-600
                            hover:bg-indigo-700
                            text-white
                            text-sm
                            font-bold
                        "
                    >

                        View Details

                    </motion.button>

                                    </div>

                                </div>

                            </motion.div>
                        );
                    }
/*
|--------------------------------------------------------------------------
| MAIN COMPONENT
|--------------------------------------------------------------------------
*/
export default function FeaturedCourses() {

    const [courses, setCourses]
        = useState([]);

    const [loading, setLoading]
        = useState(true);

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
                await axios.get(
                    "http://127.0.0.1:8000/api/courses"
                );

            setCourses(
                response.data
            );

        } catch (error) {

            console.log(error);

        } finally {

            setTimeout(() => {

                setLoading(false);

            }, 600);
        }
    };

    return (

        <section
            className="
                relative
                py-24
                overflow-hidden
                bg-gradient-to-br
                from-[#F0F6FF]
                via-white
                to-[#EEF2FF]
            "
        >

            {/* PARTICLES */}
            <FloatingParticles />

                <div
                    className="
                        relative
                        max-w-[1450px]
                        mx-auto
                        px-6
                    "
                >

                    {/* HEADER */}
                    <div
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
                                    text-[36px]
                                    leading-[48px]
                                    font-black
                                    tracking-[-2px]
                                    text-gray-900
                                "
                            >

                                វគ្គសិក្សាថ្មីៗ

                            </h4>

                            <p
                                className="
                                    text-gray-400
                                    mt-2
                                    text-base
                                "
                            >

                                រៀនជំនាញពីគ្រូជំនាញ

                            </p>

                        </div>

                        {/* VIEW ALL */}
                        <a

                            href="/courses"

                            className="
                                group
                                flex
                                items-center
                                gap-2
                                text-indigo-600
                                font-bold
                                text-sm
                                px-5
                                course-card
                                py-2.5
                                rounded-2xl
                                border
                                border-indigo-100
                                bg-indigo-50/70
                                hover:bg-indigo-600
                                hover:text-black
                                transition-all
                            "
                        >

                            មើលវគ្គសិក្សាទាំងអស់

                            <FaArrowRight
                                className="
                                    text-xs
                                "
                            />

                        </a>

                    </div>

                    {/* SWIPER */}
                    <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={24}
                    slidesPerView={4}
                    loop={true}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                    }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    breakpoints={{
                        320: { slidesPerView: 1 },
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1400: { slidesPerView: 4 },
                    }}
                    className="!pb-12"
                    >
                    {loading
                        ? Array.from({ length: 4 }).map((_, i) => (
                            <SwiperSlide key={i}>
                            <SkeletonCard />
                            </SwiperSlide>
                        ))
                        : courses.map((course, index) => (
                            <SwiperSlide key={course.id}>
                            <CourseCard course={course} index={index} />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>

        </section>
    );
}