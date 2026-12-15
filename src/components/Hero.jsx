import React from 'react'
import bgImage from '../assets/el-bistro-logo.png'
import line from'../assets/line2.png'
import Navbar from '../components/Navbar'
const Hero = () => {
  return (
    <div id="home" className='relative h-screen w-full scroll-mt-20 bg-contain bg-black bg-center bg-no-repeat' style={{ backgroundImage: `url(${bgImage})` }}>
      <Navbar />
      <div data-aos="fade-up" className='relative z-20 -mt-6 flex h-full flex-col items-center justify-center px-4 text-center text-white sm:-mt-10'>
        <img src={line} alt="" className="w-40 sm:w-56" />
        <h1 className='mb-6 text-3xl font-bold sm:text-4xl md:text-6xl'>EL BISTRO 24</h1>
      </div>
    </div>
  )
}

export default Hero