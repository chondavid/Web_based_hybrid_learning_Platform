import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/login",
                { email, password }
            );
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            window.location.href = "/";
        } catch (error) {
            console.log(error);
            alert("Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes floatDelay {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-14px); }
                }
                @keyframes shimmer {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
                @keyframes pulse-ring {
                    0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(96,165,250,0.5); }
                    70% { transform: scale(1); box-shadow: 0 0 0 12px rgba(96,165,250,0); }
                    100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(96,165,250,0); }
                }
                @keyframes slideUp {
                    0% { transform: translateY(20px); opacity: 0; }
                    100% { transform: translateY(0px); opacity: 1; }
                }
                @keyframes wave {
                    0%, 100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }
                    50% { border-radius: 30% 60% 70% 40% / 50% 60% 30% 60%; }
                }
                @keyframes spinSlow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes blob {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(15px, -15px) scale(1.05); }
                    66% { transform: translate(-10px, 10px) scale(0.97); }
                }
                @keyframes blobB {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(-18px, 12px) scale(1.07); }
                    66% { transform: translate(12px, -8px) scale(0.95); }
                }
                .float { animation: float 5s ease-in-out infinite; }
                .float-delay { animation: floatDelay 7s ease-in-out infinite; }
                .float-card { animation: float 6s ease-in-out infinite; }
                .shimmer { animation: shimmer 2.5s ease-in-out infinite; }
                .pulse-ring { animation: pulse-ring 2.5s ease-in-out infinite; }
                .slide-up { animation: slideUp 0.8s ease forwards; }
                .blob-a { animation: blob 9s ease-in-out infinite; }
                .blob-b { animation: blobB 11s ease-in-out infinite; }
                .spin-slow { animation: spinSlow 18s linear infinite; }
                .wave-shape { animation: wave 8s ease-in-out infinite; }
            `}</style>

            <section className="flex items-center justify-center bg-[#EEF2FF] px-6 py-10">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="w-full max-w-[780px] rounded-[28px] overflow-hidden shadow-[0_20px_60px_rgba(37,99,235,0.18)] grid grid-cols-1 lg:grid-cols-2"
                >

                    {/* ==================== LEFT SIDE ==================== */}
                    <div className="relative overflow-hidden bg-[#1d4ed8] flex flex-col justify-between p-7 min-h-[500px]">

                        {/* BG BLOBS */}
                        <div className="blob-a absolute -top-16 -left-16 w-64 h-64 rounded-full"
                            style={{ background: "rgba(96,165,250,0.35)" }} />
                        <div className="blob-b absolute -bottom-10 -right-10 w-56 h-56 rounded-full"
                            style={{ background: "rgba(59,130,246,0.3)" }} />

                        {/* DOT GRID */}
                        <div className="absolute inset-0 opacity-[0.08]"
                            style={{
                                backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                                backgroundSize: "26px 26px"
                            }}
                        />

                        {/* SPINNING RING */}
                        <div className="spin-slow absolute top-8 right-8 w-24 h-24 rounded-full border-2 border-dashed border-white/20" />
                        <div className="spin-slow absolute bottom-24 left-6 w-16 h-16 rounded-full border border-dashed border-white/15"
                            style={{ animationDirection: "reverse", animationDuration: "12s" }} />

                        {/* TOP BADGE */}
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1.5">
                                <span className="shimmer w-2 h-2 rounded-full bg-green-400 inline-block" />
                                <span className="text-white/90 text-[11px] font-medium">សូមស្វាគម៏</span>
                            </div>
                        </div>

                        {/* STUDENT IMAGE — FLOATING */}
                        <div className="relative z-10 flex justify-center">
                            <div className="float relative">

                                {/* GLOW BEHIND IMAGE */}
                                <div className="absolute inset-0 rounded-2xl blur-2xl scale-95"
                                    style={{ background: "rgba(147,197,253,0.25)" }} />

                                {/* IMAGE */}
                                <img
                                    src="https://img.magnific.com/free-vector/access-control-system-abstract-concept_335657-3180.jpg?semt=ais_hybrid&w=740&q=80"
                                    alt="Students learning"
                                    className="relative z-10 w-[220px] h-[220px] object-cover rounded-2xl border-4 border-white/20 shadow-2xl"
                                />

                            </div>
                        </div>

                        {/* PROGRESS CARD */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            className="relative z-10 bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl p-4"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div>
                                    <p className="text-white font-semibold text-sm">My Progress</p>
                                    <p className="text-white/60 text-[10px]">React Masterclass</p>
                                </div>
                                <span className="text-white font-black text-lg">72%</span>
                            </div>
                            <div className="w-full bg-white/20 rounded-full h-1.5">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "72%" }}
                                    transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
                                    className="bg-white rounded-full h-1.5"
                                />
                            </div>
                        </motion.div>

                        {/* BOTTOM TEXT */}
                        <div className="relative z-10">
                            <h2 className="text-white font-black text-[26px] leading-[32px] tracking-[-1px]">
                                Learn Anytime,<br />Anywhere
                            </h2>
                            <p className="mt-1.5 text-white/70 text-xs leading-5">
                                Join thousands of students mastering modern digital skills.
                            </p>
                        </div>

                        {/* WAVE BOTTOM */}
                        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 400 40" preserveAspectRatio="none">
                            <path fill="rgba(255,255,255,0.06)" d="M0,20 C100,40 300,0 400,20 L400,40 L0,40 Z">
                                <animate attributeName="d" dur="5s" repeatCount="indefinite"
                                    values="M0,20 C100,40 300,0 400,20 L400,40 L0,40 Z;M0,10 C100,0 300,40 400,10 L400,40 L0,40 Z;M0,20 C100,40 300,0 400,20 L400,40 L0,40 Z" />
                            </path>
                        </svg>

                    </div>

                    {/* ==================== RIGHT SIDE ==================== */}
                    <div className="bg-white px-8 lg:px-10 py-10 flex items-center">
                        <div className="w-full">

                            <div className="mb-7">
                                <h1 className="text-[36px] leading-[42px] font-black tracking-[-1.5px] text-gray-900">
                                   ​Welcome
                                </h1>
                                <p className="mt-2 text-gray-500 text-sm">
                                    Login to continue your learning journey
                                </p>
                            </div>

                            <form onSubmit={handleLogin}>

                                {/* EMAIL */}
                                <div className="mb-4">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>
                                    <div className="flex items-center h-12 px-4 rounded-xl bg-[#F8FAFC] border border-gray-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                                        <FaEnvelope className="text-gray-400 mr-3 text-sm" />
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full bg-transparent outline-none text-gray-700 text-sm"
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD */}
                                <div className="mb-4">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Password
                                    </label>
                                    <div className="flex items-center h-12 px-4 rounded-xl bg-[#F8FAFC] border border-gray-200 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 transition">
                                        <FaLock className="text-gray-400 mr-3 text-sm" />
                                        <input
                                            type="password"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full bg-transparent outline-none text-gray-700 text-sm"
                                        />
                                    </div>
                                </div>

                                {/* OPTIONS */}
                                <div className="flex items-center justify-between mb-5">
                                    <label className="flex items-center gap-2 text-gray-500 text-xs">
                                        <input type="checkbox" />
                                        Remember me
                                    </label>
                                    <Link to="/forgot-password" className="text-blue-600 font-semibold text-xs hover:underline">
                                        Forgot Password?
                                    </Link>
                                </div>

                                {/* LOGIN BUTTON */}
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={loading}
                                    className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition shadow-lg shadow-blue-200"
                                >
                                    {loading ? "Loading..." : "Login"}
                                </motion.button>

                                {/* DIVIDER */}
                                <div className="flex items-center gap-3 my-3">
                                    <div className="flex-1 h-px bg-gray-200" />
                                    <span className="text-xs text-gray-400">ឬ</span>
                                    <div className="flex-1 h-px bg-gray-200" />
                                </div>

                                {/* GOOGLE BUTTON */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        window.location.href = "http://127.0.0.1:8000/api/auth/google";
                                    }}
                                    className="flex items-center justify-center gap-3 w-full h-12 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-medium text-sm transition cursor-pointer"
                                >
                                    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                                        <path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.2 33.5 29.7 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.1 8 3l6-6C34.5 6.5 29.6 4.5 24 4.5 12.7 4.5 3.5 13.7 3.5 25S12.7 45.5 24 45.5c11 0 20-8 20-20 0-1.3-.2-2.7-.5-5.5z"/>
                                        <path fill="#34A853" d="M6.3 14.7l7 5.1C15 16.2 19.1 13.5 24 13.5c3.1 0 5.9 1.1 8 3l6-6C34.5 6.5 29.6 4.5 24 4.5c-7.7 0-14.3 4.4-17.7 10.2z"/>
                                        <path fill="#FBBC05" d="M24 45.5c5.5 0 10.4-1.8 14.2-5l-6.6-5.4C29.5 36.8 26.9 37.5 24 37.5c-5.6 0-10.3-3.7-12-8.7l-6.9 5.3C8.4 40.8 15.5 45.5 24 45.5z"/>
                                        <path fill="#EA4335" d="M44.5 20H24v8.5h11.8c-.9 2.4-2.6 4.4-4.9 5.7l6.6 5.4C41.8 36.3 44.5 31 44.5 25c0-1.3-.2-2.7-.5-5z"/>
                                    </svg>
                                    បន្តចូលជាមួយ Google
                                </button>

                            </form>

                            {/* REGISTER */}
                            <div className="mt-6 text-center">
                                <p className="text-gray-500 text-sm">
                                    Don't have an account?
                                    <Link to="/register" className="ml-2 text-blue-600 font-bold hover:underline">
                                        Create Account
                                    </Link>
                                </p>
                            </div>

                        </div>
                    </div>

                </motion.div>
            </section>
        </>
    );
}