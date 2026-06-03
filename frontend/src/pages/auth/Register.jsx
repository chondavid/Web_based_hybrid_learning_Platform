import { useState } from "react";
import axios from "axios";
import { FaUser, FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/register",
                {
                    name,
                    email,
                    password,
                    password_confirmation: passwordConfirmation,
                }
            );
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            window.location.href = "/";
        } catch (error) {
            setMessage(error.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    const fields = [
        {
            label: "Full Name",
            icon: <FaUser className="text-gray-400 mr-3 text-xs" />,
            type: "text",
            placeholder: "Your full name",
            value: name,
            onChange: (e) => setName(e.target.value),
        },
        {
            label: "Email",
            icon: <FaEnvelope className="text-gray-400 mr-3 text-xs" />,
            type: "email",
            placeholder: "you@email.com",
            value: email,
            onChange: (e) => setEmail(e.target.value),
        },
        {
            label: "Password",
            icon: <FaLock className="text-gray-400 mr-3 text-xs" />,
            type: "password",
            placeholder: "Password",
            value: password,
            onChange: (e) => setPassword(e.target.value),
        },
        {
            label: "Confirm Password",
            icon: <FaLock className="text-gray-400 mr-3 text-xs" />,
            type: "password",
            placeholder: "Confirm password",
            value: passwordConfirmation,
            onChange: (e) => setPasswordConfirmation(e.target.value),
        },
    ];

    return (
        <section className="bg-gradient-to-br from-[#EFF6FF] via-white to-[#DBEAFE] flex items-center justify-center px-4 py-4">

            {/* BACKGROUND BLOBS */}
            <div className="absolute top-[-80px] left-[-80px] w-[200px] h-[200px] rounded-full bg-blue-200/40 blur-3xl pointer-events-none" />
            <div className="absolute bottom-[-80px] right-[-80px] w-[200px] h-[200px] rounded-full bg-indigo-200/40 blur-3xl pointer-events-none" />

            {/* CARD */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-[760px] bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_16px_48px_rgba(37,99,235,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-2"
            >
                {/* LEFT — STUDENT IMAGE */}
                <div className="hidden lg:flex relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex-col items-center justify-center p-8 overflow-hidden">

                    {/* BLOBS */}
                    <div className="absolute top-[-60px] left-[-60px] w-[180px] h-[180px] rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute bottom-[-60px] right-[-60px] w-[180px] h-[180px] rounded-full bg-blue-300/10 blur-3xl" />

                    {/* BADGE */}
                    <div className="relative z-10 inline-flex items-center px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold mb-5">
                        Modern Learning Platform
                    </div>

                    {/* IMAGE */}
                    <img
                        src="https://img.freepik.com/premium-vector/student-sitting-books-with-laptop-surfing-internet-concepts-education-elearn_136162-330.jpg?semt=ais_rp_50_assets&w=740&q=80"
                        alt="Student learning"
                        className="relative z-10 w-[260px] h-[260px] object-cover rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.3)] border border-white/10"
                    />

                    {/* TITLE */}
                    <h2 className="relative z-10 text-white text-2xl font-black tracking-tight text-center mt-6 leading-tight">
                        Start Your Learning
                        <br />Journey Today
                    </h2>

                    {/* STATS */}
                    <div className="relative z-10 mt-6 grid grid-cols-3 gap-3 w-full">
                        {[
                            { value: "50K+", label: "Students" },
                            { value: "120+", label: "Courses" },
                            { value: "98%", label: "Success" },
                        ].map((s) => (
                            <div key={s.label} className="bg-white/10 backdrop-blur-md rounded-xl py-3 text-center">
                                <p className="text-white text-lg font-black">{s.value}</p>
                                <p className="text-blue-100 text-xs mt-0.5">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT — FORM */}
                <div className="px-7 py-8">
                {/* LOGO */}
                <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-[0_8px_24px_rgba(37,99,235,0.25)] mb-5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14L21 9L12 4L3 9L12 14ZM12 14L18 11V17L12 20L6 17V11L12 14Z" />
                    </svg>
                </div>

                {/* HEADER */}
                <h1 className="text-2xl font-black tracking-tight text-gray-900 leading-tight">
                    Create Account
                </h1>
                <p className="mt-1 mb-6 text-sm text-gray-500 leading-relaxed">
                    Start your learning journey today.
                </p>

                {/* FORM */}
                <form onSubmit={handleRegister} className="space-y-4">
                    {fields.map((field) => (
                        <div key={field.label}>
                            <label className="block mb-1.5 text-xs font-semibold text-gray-600">
                                {field.label}
                            </label>
                            <div className="flex items-center h-10 px-3 rounded-xl border border-gray-200 bg-gray-50 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition">
                                {field.icon}
                                <input
                                    type={field.type}
                                    placeholder={field.placeholder}
                                    value={field.value}
                                    onChange={field.onChange}
                                    className="w-full bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
                                />
                            </div>
                        </div>
                    ))}

                    {/* BUTTON */}
                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={loading}
                        className="w-full h-10 mt-1 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(37,99,235,0.25)] hover:shadow-[0_12px_32px_rgba(37,99,235,0.35)] transition-all disabled:opacity-60"
                    >
                        {loading ? "Creating..." : "Create Account"}
                        <FaArrowRight className="text-xs" />
                    </motion.button>
                </form>

                {/* ERROR */}
                {message && (
                    <div className="mt-4 py-3 px-4 rounded-xl bg-red-50 border border-red-100 text-red-500 text-center text-xs font-medium">
                        {message}
                    </div>
                )}

                {/* FOOTER */}
                <p className="mt-5 text-center text-sm text-gray-500">
                    Already have an account?
                    <Link to="/login" className="ml-1.5 text-blue-600 font-bold hover:underline">
                        Login
                    </Link>
                </p>
                </div>
            </motion.div>
        </section>
    );
}