import {

    useNavigate,

    useParams

} from "react-router-dom";

import Swal from "sweetalert2";

export default function CourseDetail() {

    const navigate =
        useNavigate();

    const { id } =
        useParams();

    /*
    |--------------------------------------------------------------------------
    | WATCH VIDEO
    |--------------------------------------------------------------------------
    */

    const handleWatchVideo =
    () => {

        /*
        |--------------------------------------------------------------------------
        | CHECK TOKEN
        |--------------------------------------------------------------------------
        */

        const token =
            localStorage.getItem(
                "token"
            );

        /*
        |--------------------------------------------------------------------------
        | NO ACCOUNT
        |--------------------------------------------------------------------------
        */

        if (!token) {

            Swal.fire({

                icon: "warning",

                title:
                    "Create Account Required",

                text:
                    "Please create account first to watch videos.",

                confirmButtonColor:
                    "#2563EB"
            });

            navigate("/register");

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | LOGIN
        |--------------------------------------------------------------------------
        */

        navigate(`/lesson/${id}`);
    };

    return (

        <div>

            <button

                onClick={
                    handleWatchVideo
                }

                className="
                    h-14
                    px-8
                    rounded-2xl
                    bg-indigo-600
                    text-white
                    font-bold
                "
            >

                Watch Video

            </button>

        </div>
    );
}