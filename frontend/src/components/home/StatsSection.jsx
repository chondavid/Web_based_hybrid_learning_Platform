import {

  FaBookOpen,
  FaUsers,
  FaChalkboardTeacher,
  FaStar

} from "react-icons/fa"

export default function StatsSection() {

  const stats = [

    {
      id: 1,
      icon: <FaBookOpen />,
      total: "500+",
      label: "Online Courses",
      gradient: "from-blue-500 to-indigo-600",
      bg: "bg-blue-100"
    },

    {
      id: 2,
      icon: <FaUsers />,
      total: "10K+",
      label: "Active Students",
      gradient: "from-pink-500 to-rose-500",
      bg: "bg-pink-100"
    },

    {
      id: 3,
      icon: <FaChalkboardTeacher />,
      total: "200+",
      label: "Expert Instructors",
      gradient: "from-green-500 to-emerald-600",
      bg: "bg-green-100"
    },

    {
      id: 4,
      icon: <FaStar />,
      total: "4.9/5",
      label: "Student Rating",
      gradient: "from-yellow-500 to-orange-500",
      bg: "bg-yellow-100"
    },
  ]

  return (

    <section
      className="relative
                 -mt-16
                 z-20
                 px-6">

      <div
        className="max-w-7xl
                   mx-auto">

        <div
          className="grid
                     md:grid-cols-2
                     lg:grid-cols-4
                     gap-8">

          {
            stats.map((item) => (

              <div
                key={item.id}

                className="group
                           bg-white/80
                           backdrop-blur-xl
                           border
                           border-white
                           shadow-xl
                           rounded-[32px]
                           p-8
                           hover:-translate-y-3
                           hover:shadow-2xl
                           transition-all
                           duration-500">

                {/* ICON */}
                <div
                  className={`w-20 h-20
                              rounded-3xl
                              flex
                              items-center
                              justify-center
                              text-4xl
                              text-white
                              bg-gradient-to-r
                              ${item.gradient}
                              shadow-xl`}>

                  {item.icon}

                </div>

                {/* TOTAL */}
                <h2
                  className="text-5xl
                             font-black
                             text-gray-900
                             mt-8">

                  {item.total}

                </h2>

                {/* LABEL */}
                <p
                  className="text-gray-500
                             text-lg
                             mt-3">

                  {item.label}

                </p>

              </div>
            ))
          }

        </div>

      </div>

    </section>
  )
}