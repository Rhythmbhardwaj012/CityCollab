import React from 'react'
import { IoIosArrowDown } from "react-icons/io";

function HeroSection() {
  return (
    <div className='flex flex-col justify-center items-center font-archivo'>
        <div className='flex flex-col justify-center items-center md:mt-24 p-3 bg-cover bg-center w-full h-screen' style={{ backgroundImage: "url('/assets/heroImage.png')" }}>
            <h1 className='text-3xl -mt-[140%] md:-mt-[40%] md:text-6xl text-center font-bold text-gray-800'>Transforming City Planning <br /> through <span className='bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-gradient inline-flex flex-col'>Collaboration</span></h1>
            <p className='text-center p-2 mt-4 md:text-lg'>Unifying departments to enhance urban projects, streamline processes, <br className='max-sm:hidden'/> and drive efficient development across Indian cities</p>
            <IoIosArrowDown />
        </div>
    </div>
  )
}

export default HeroSection