import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTelegramPlane,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt
} from "react-icons/fa";

import { motion } from "framer-motion";

import { Link } from "react-router-dom";

export default function Footer() {

  return (

      <footer
          className="
              relative
              overflow-hidden
              bg-[#0F172A]
              text-white
              pt-24
              pb-10
              mt-24
          "
      >

          {/* BACKGROUND BLUR */}
          <div
              className="
                  absolute
                  top-[-120px]
                  left-[-120px]
                  w-[280px]
                  h-[280px]
                  rounded-full
                  bg-blue-500/20
                  blur-3xl
              "
          />

          <div
              className="
                  absolute
                  bottom-[-120px]
                  right-[-120px]
                  w-[280px]
                  h-[280px]
                  rounded-full
                  bg-indigo-500/20
                  blur-3xl
              "
          />

          <div
              className="
                  relative
                  max-w-7xl
                  mx-auto
                  px-6
              "
          >

              {/* TOP SECTION */}
              <div
                  className="
                      grid
                      grid-cols-1
                      md:grid-cols-2
                      lg:grid-cols-4
                      gap-14
                      pb-16
                      border-b
                      border-white/10
                  "
              >

                  {/* BRAND */}
                  <div>

                      {/* LOGO */}
                      <div
                          className="
                              flex
                              items-center
                              gap-4
                          "
                      >

                          <motion.div

                              whileHover={{
                                  rotate: 8,
                                  scale: 1.08
                              }}

                              className="
                                  w-[60px]
                                  h-[60px]
                                  rounded-[22px]
                                  bg-gradient-to-br
                                  from-blue-500
                                  to-blue-700
                                  flex
                                  items-center
                                  justify-center
                                  shadow-[0_15px_40px_rgba(37,99,235,0.35)]
                              "
                          >

                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  strokeWidth={2}
                                  stroke="currentColor"
                                  className="
                                      w-7
                                      h-7
                                      text-white
                                  "
                              >

                                  <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="
                                          M12 14L21 9L12 4L3 9L12 14ZM12 14
                                          L18 11V17L12 20L6 17V11L12 14Z
                                      "
                                  />

                              </svg>

                          </motion.div>

                          <div>

                              <h1
                                  className="
                                      text-2xl
                                      font-black
                                      tracking-[-1px]
                                  "
                              >

                                  DCS Learn

                              </h1>

                              <p
                                  className="
                                      text-gray-400
                                      text-sm
                                      mt-1
                                  "
                              >

                                  Hybrid Learning Platform

                              </p>

                          </div>

                      </div>

                      {/* DESCRIPTION */}
                      <p
                          className="
                              mt-6
                              text-gray-400
                              leading-8
                          "
                      >

                          Learn modern skills with expert instructors
                          through interactive online learning experiences.

                      </p>

                      {/* SOCIAL */}
                      <div
                          className="
                              flex
                              items-center
                              gap-4
                              mt-8
                          "
                      >

                          {
                              [
                                  FaFacebookF,
                                  FaInstagram,
                                  FaYoutube,
                                  FaTelegramPlane
                              ].map((Icon, index) => (

                                  <motion.a

                                      key={index}

                                      whileHover={{
                                          y: -4,
                                          scale: 1.1
                                      }}

                                      href="#"

                                      className="
                                          w-11
                                          h-11
                                          rounded-2xl
                                          bg-white/5
                                          border
                                          border-white/10
                                          flex
                                          items-center
                                          justify-center
                                          text-gray-300
                                          hover:bg-blue-600
                                          hover:text-white
                                          transition
                                      "
                                  >

                                      <Icon size={16} />

                                  </motion.a>

                              ))
                          }

                      </div>

                  </div>

                  {/* QUICK LINKS */}
                  <div>

                      <h2
                          className="
                              text-xl
                              font-bold
                              mb-7
                          "
                      >

                          Quick Links

                      </h2>

                      <div
                          className="
                              flex
                              flex-col
                              gap-5
                          "
                      >

                          {
                              [
                                  "Home",
                                  "Courses",
                                  "Instructors",
                                  "Books",
                                  "Contact"
                              ].map((item, index) => (

                                  <Link

                                      key={index}

                                      to="/"

                                      className="
                                          text-gray-400
                                          hover:text-white
                                          transition
                                          hover:translate-x-1
                                      "
                                  >

                                      {item}

                                  </Link>

                              ))
                          }

                      </div>

                  </div>

                  {/* COURSES */}
                  <div>

                      <h2
                          className="
                              text-xl
                              font-bold
                              mb-7
                          "
                      >

                          Popular Courses

                      </h2>

                      <div
                          className="
                              flex
                              flex-col
                              gap-5
                          "
                      >

                          {
                              [
                                  "Web Development",
                                  "UI/UX Design",
                                  "React JS",
                                  "Laravel API",
                                  "Digital Marketing"
                              ].map((item, index) => (

                                  <Link

                                      key={index}

                                      to="/courses"

                                      className="
                                          text-gray-400
                                          hover:text-white
                                          transition
                                          hover:translate-x-1
                                      "
                                  >

                                      {item}

                                  </Link>

                              ))
                          }

                      </div>

                  </div>

                  {/* CONTACT */}
                  <div>

                      <h2
                          className="
                              text-xl
                              font-bold
                              mb-7
                          "
                      >

                          Contact Us

                      </h2>

                      <div
                          className="
                              flex
                              flex-col
                              gap-6
                          "
                      >

                          {/* ADDRESS */}
                          <div
                              className="
                                  flex
                                  gap-4
                              "
                          >

                              <div
                                  className="
                                      w-11
                                      h-11
                                      rounded-2xl
                                      bg-white/5
                                      border
                                      border-white/10
                                      flex
                                      items-center
                                      justify-center
                                      text-blue-400
                                      shrink-0
                                  "
                              >

                                  <FaMapMarkerAlt />

                              </div>

                              <div>

                                  <h4
                                      className="
                                          font-semibold
                                          mb-1
                                      "
                                  >

                                      Address

                                  </h4>

                                  <p
                                      className="
                                          text-gray-400
                                          text-sm
                                          leading-7
                                      "
                                  >

                                      Phnom Penh, Cambodia

                                  </p>

                              </div>

                          </div>

                          {/* EMAIL */}
                          <div
                              className="
                                  flex
                                  gap-4
                              "
                          >

                              <div
                                  className="
                                      w-11
                                      h-11
                                      rounded-2xl
                                      bg-white/5
                                      border
                                      border-white/10
                                      flex
                                      items-center
                                      justify-center
                                      text-blue-400
                                      shrink-0
                                  "
                              >

                                  <FaEnvelope />

                              </div>

                              <div>

                                  <h4
                                      className="
                                          font-semibold
                                          mb-1
                                      "
                                  >

                                      Email

                                  </h4>

                                  <p
                                      className="
                                          text-gray-400
                                          text-sm
                                      "
                                  >

                                      support@dcslearn.com

                                  </p>

                              </div>

                          </div>

                          {/* PHONE */}
                          <div
                              className="
                                  flex
                                  gap-4
                              "
                          >

                              <div
                                  className="
                                      w-11
                                      h-11
                                      rounded-2xl
                                      bg-white/5
                                      border
                                      border-white/10
                                      flex
                                      items-center
                                      justify-center
                                      text-blue-400
                                      shrink-0
                                  "
                              >

                                  <FaPhoneAlt />

                              </div>

                              <div>

                                  <h4
                                      className="
                                          font-semibold
                                          mb-1
                                      "
                                  >

                                      Phone

                                  </h4>

                                  <p
                                      className="
                                          text-gray-400
                                          text-sm
                                      "
                                  >

                                      +855 12 345 678

                                  </p>

                              </div>

                          </div>

                      </div>

                  </div>

              </div>

              {/* BOTTOM */}
              <div
                  className="
                      pt-8
                      flex
                      flex-col
                      md:flex-row
                      items-center
                      justify-between
                      gap-4
                  "
              >

                  <p
                      className="
                          text-gray-500
                          text-sm
                      "
                  >

                      © 2026 DCS Learn. All rights reserved.

                  </p>

                  <div
                      className="
                          flex
                          items-center
                          gap-6
                          text-sm
                      "
                  >

                      <Link
                          to="/"
                          className="
                              text-gray-500
                              hover:text-white
                              transition
                          "
                      >

                          Privacy Policy

                      </Link>

                      <Link
                          to="/"
                          className="
                              text-gray-500
                              hover:text-white
                              transition
                          "
                      >

                          Terms of Service

                      </Link>

                  </div>

              </div>

          </div>

      </footer>
  );
}