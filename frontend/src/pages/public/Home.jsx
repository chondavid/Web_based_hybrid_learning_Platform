import HeroSection
from "../../components/home/HeroSection"

import AutoScroll
from "../../components/home/AutoScroll"

// import StatsSection
// from "../../components/home/StatsSection"

import FeaturedCourses
from "../../components/home/FeaturedCourses"

export default function Home() {

  return (

    <div>
      <HeroSection />
      <AutoScroll/>
      {/* <StatsSection /> */}
      <FeaturedCourses />
    </div>
  )
}