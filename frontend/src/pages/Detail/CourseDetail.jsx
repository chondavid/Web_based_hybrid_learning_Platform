import {

    useEffect,

    useState

} from "react";

import axios from "axios";

import {

    useNavigate,

    useParams

} from "react-router-dom";

import {

    FaPlay

} from "react-icons/fa";

import Swal from "sweetalert2";

export default function CourseDetail() {

    /*
    |--------------------------------------------------------------------------
    | PARAMS
    |--------------------------------------------------------------------------
    */

    const { id } =
        useParams();

    /*
    |--------------------------------------------------------------------------
    | NAVIGATE
    |--------------------------------------------------------------------------
    */

    const navigate =
        useNavigate();

    /*
    |--------------------------------------------------------------------------
    | STATE
    |--------------------------------------------------------------------------
    */

    const [course,
    setCourse]
        
    = useState({});

    /*
    |--------------------------------------------------------------------------
    | FETCH COURSE
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        fetchCourse();
    
    }, []);
    
    const fetchCourse =
    async () => {
    
        try {
    
            const response =
                await axios.get(
    
                    `http://127.0.0.1:8000/api/courses/${id}`
                );
    
            console.log(
                response.data
            );
    
            setCourse(
                response.data
            );
    
        } catch (error) {
    
            console.log(error);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | HANDLE LESSON
    |--------------------------------------------------------------------------
    */

    const handleLesson =
    (lesson) => {

        /*
        |--------------------------------------------------------------------------
        | FREE PREVIEW
        |--------------------------------------------------------------------------
        */

        if (lesson.is_preview) {

            navigate(
                `/lesson/${lesson.id}`
            );

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | CHECK LOGIN
        |--------------------------------------------------------------------------
        */

        const token =
            localStorage.getItem(
                "token"
            );

        /*
        |--------------------------------------------------------------------------
        | NOT LOGIN
        |--------------------------------------------------------------------------
        */

        if (!token) {

            Swal.fire({

                icon: "warning",

                title:
                    "Login Required",

                text:
                    "Please register or login first.",

                confirmButtonColor:
                    "#4F46E5"
            });

            navigate("/register");

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | LOGIN
        |--------------------------------------------------------------------------
        */

        navigate(
            `/lesson/${lesson.id}`
        );
    };

    return (

        <div
            className="
                min-h-screen
                bg-[#F5F9FF]
                py-16
                px-6
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                "
            >

                {/* THUMBNAIL */}
                <div
                    className="
                        rounded-[32px]
                        overflow-hidden
                        shadow-xl
                    "
                >

<img

    src={
        course?.thumbnail

        ?

        `http://127.0.0.1:8000/storage/${course.thumbnail}`

        :

        ""
    }

    alt={course?.title}

    className="
        w-full
        h-[500px]
        object-cover
    "
/>
                </div>

                {/* CONTENT */}
                <div
                    className="
                        mt-10
                        grid
                        lg:grid-cols-3
                        gap-10
                    "
                >

                    {/* LEFT */}
                    <div
                        className="
                            lg:col-span-2
                        "
                    >

                        <p
                            className="
                                text-indigo-600
                                font-bold
                            "
                        >

                            {course?.category}

                        </p>

                        <h1
                            className="
                                text-5xl
                                font-black
                                text-gray-900
                                mt-4
                            "
                        >

                            {course?.title}

                        </h1>

                        <p
                            className="
                                mt-6
                                text-lg
                                text-gray-600
                                leading-9
                            "
                        >

                            {course?.description}

                        </p>

                        {/* LESSONS */}
                        <div className="mt-14">

                            <h2
                                className="
                                    text-3xl
                                    font-black
                                    text-gray-900
                                    mb-8
                                "
                            >

                                Course Lessons

                            </h2>

                            <div className="space-y-5">

                                {
                                    course?.lessons?.map(

                                        (lesson) => (

                                            <div

                                                key={lesson.id}

                                                className="
                                                    bg-white
                                                    rounded-3xl
                                                    p-6
                                                    shadow-sm
                                                    border
                                                    border-gray-100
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
                                                        gap-5
                                                    "
                                                >

                                                    <div
                                                        className="
                                                            w-14
                                                            h-14
                                                            rounded-2xl
                                                            bg-indigo-100
                                                            text-indigo-600
                                                            flex
                                                            items-center
                                                            justify-center
                                                        "
                                                    >

                                                        <FaPlay />

                                                    </div>

                                                    <div>

                                                        <h3
                                                            className="
                                                                text-xl
                                                                font-bold
                                                                text-gray-900
                                                            "
                                                        >

                                                            {lesson.title}

                                                        </h3>

                                                        <p
                                                            className="
                                                                text-gray-500
                                                                mt-1
                                                            "
                                                        >

                                                            {lesson.content}

                                                        </p>

                                                    </div>

                                                </div>

                                                {/* BUTTON */}
                                                <button

                                                    onClick={() =>
                                                        handleLesson(
                                                            lesson
                                                        )
                                                    }

                                                    className={`
                                                        h-11
                                                        px-5
                                                        rounded-xl
                                                        text-white
                                                        font-bold

                                                        ${lesson.is_preview

                                                            ?

                                                            "bg-green-500"

                                                            :

                                                            "bg-indigo-600"
                                                        }
                                                    `}
                                                >

                                                    {
                                                        lesson.is_preview

                                                        ?

                                                        "Preview"

                                                        :

                                                        "Watch"
                                                    }

                                                </button>

                                            </div>
                                        )
                                    )
                                }

                            </div>

                        </div>

                    </div>

                    {/* RIGHT */}
                    <div>

                        <div
                            className="
                                sticky
                                top-24
                                bg-white
                                rounded-[32px]
                                p-8
                                shadow-xl
                            "
                        >

                            <h2
                                className="
                                    text-5xl
                                    font-black
                                    text-indigo-600
                                "
                            >

                                ${course?.price}

                            </h2>

                            <button
                                className="
                                    w-full
                                    h-14
                                    rounded-2xl
                                    bg-indigo-600
                                    hover:bg-indigo-700
                                    text-white
                                    font-bold
                                    text-lg
                                    mt-8
                                "
                            >

                                Enroll Now

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}