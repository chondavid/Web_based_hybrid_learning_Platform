import { useEffect, useState } from "react";
import axios from "axios";

export default function MyProfile() {

    const [user, setUser] = useState({});

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response =
                    await axios.get(

                        "http://127.0.0.1:8000/api/me",

                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }
                    );

                setUser(
                    response.data
                );

            } catch (error) {

                console.log(error);
            }
        };

        fetchProfile();

    }, []);

    return (
        <div className="bg-white rounded-3xl shadow-lg p-8 text-center">

            <img
                src={
                    user?.avatar
                        ? `http://127.0.0.1:8000/storage/${user.avatar}`
                        : "/default-avatar.png"
                }
                className="
                    w-40
                    h-40
                    rounded-full
                    object-cover
                    mx-auto
                    border-4
                    border-indigo-500
                "
            />

            <h2 className="mt-5 text-2xl font-bold">
                {user?.name}
            </h2>

            <p className="text-gray-500">
                {user?.email}
            </p>

            <div className="mt-4">

                <span
                    className="
                        px-4
                        py-2
                        rounded-full
                        bg-indigo-100
                        text-indigo-600
                    "
                >
                    {user?.role}
                </span>

            </div>
        
    </div>
    );
}