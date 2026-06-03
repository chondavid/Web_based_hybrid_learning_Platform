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
                await api.get("/Instructor");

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

        <section>
            
        </section>
    );
}