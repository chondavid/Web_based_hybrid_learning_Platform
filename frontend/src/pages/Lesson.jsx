import {

    useParams

} from "react-router-dom";

export default function Lesson() {

    /*
    |--------------------------------------------------------------------------
    | COURSE ID
    |--------------------------------------------------------------------------
    */

    const { id } =
        useParams();

    return (

        <div
            className="
                min-h-screen
                bg-gray-100
                flex
                items-center
                justify-center
                p-10
            "
        >

            <div
                className="
                    bg-white
                    rounded-3xl
                    shadow-lg
                    p-10
                    max-w-4xl
                    w-full
                    text-center
                "
            >

                <h1
                    className="
                        text-5xl
                        font-black
                        text-gray-900
                    "
                >

                    Lesson Page

                </h1>

                <p
                    className="
                        mt-5
                        text-lg
                        text-indigo-600
                        font-semibold
                    "
                >

                    Course ID: {id}

                </p>

                <p
                    className="
                        mt-6
                        text-gray-500
                        leading-8
                    "
                >

                    Welcome to your
                    learning lesson page.

                </p>

                {/* VIDEO */}
                <div
                    className="
                        mt-10
                        rounded-3xl
                        overflow-hidden
                    "
                >

                    <iframe

                        className="
                            w-full
                            h-[450px]
                        "

                        src="
https://www.youtube.com/embed/dGcsHMXbSOA
"

                        title="Course Video"

                        allowFullScreen
                    />

                </div>

            </div>

        </div>
    );
}