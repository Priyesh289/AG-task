import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import { assets } from '../assets/assets'

const Home = () => {
    return (
        <div
            className="relative min-h-screen w-full 
             bg-gradient-to-r from-[#1C1938] to-[#121312] 
             overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `
      linear-gradient(to right, #1C1938, #121312),
      url(${assets.b})
    `
            }}
        >
            <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
                <Navbar />
                <Hero />
            </div>
        </div>

    )
}

export default Home